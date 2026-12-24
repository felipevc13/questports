-- Count installs made by the QuestPorts app on the headset.
-- Apply this manually in the Supabase SQL editor after review. Do not run it
-- from CI. Safe to run again.
--
-- private.port_install_count_rows() only read public.port_verifications, which
-- gets a row from a WebUSB install. The app never reports a serial or a headset
-- model, so its installs were only in analytics_events and never counted.
--
-- public.port_app_installs holds one row per port and device for those installs.
-- It is a counter, not a headset check: it never feeds a badge or a summary.
--
-- Backfill: past installs come from analytics_events. This is an estimate.
-- visitor_hash changes every UTC day, so the same headset installing the same
-- port on two days counts twice. The hash is hashed again here, so a kept row
-- cannot be joined back to analytics_events. Send to Quest rows have no
-- visitor_hash and count once each.
--
-- analytics_events is pruned at 60 days and the oldest app installs are already
-- at that age, so every day before this runs loses one day of history.
--
-- Run it once after the merge, and once more after the site deploy: the second
-- run adds the installs made in between. It only reads events older than the
-- first install the new site code recorded, so nothing is counted twice.

begin;

create table if not exists public.port_app_installs (
  port_slug text not null references public.ports (slug) on update cascade on delete cascade,
  device_fingerprint text not null,
  source text not null,
  first_install_at timestamptz not null default now(),
  last_install_at timestamptz not null default now(),
  primary key (port_slug, device_fingerprint),
  constraint port_app_installs_fingerprint check (device_fingerprint ~ '^[a-f0-9]{64}$'),
  constraint port_app_installs_source check (source in ('app', 'remote', 'backfill'))
);

comment on table public.port_app_installs is
  'One row per port and device installed by the QuestPorts app. Server only. Read through port_install_counts.';
comment on column public.port_app_installs.source is
  'app = in-headset install. remote = Send to Quest. backfill = estimated from analytics_events.';

alter table public.port_app_installs enable row level security;
revoke all on table public.port_app_installs from public, anon, authenticated;
grant select, insert, update, delete on table public.port_app_installs to service_role;

insert into public.port_app_installs (port_slug, device_fingerprint, source, first_install_at, last_install_at)
select
  e.port_slug,
  encode(sha256(convert_to('backfill:' || coalesce(e.visitor_hash, e.id::text), 'UTF8')), 'hex'),
  'backfill',
  min(e.created_at),
  max(e.created_at)
from public.analytics_events e
join public.ports p on p.slug = e.port_slug
where e.event = 'install_success'
  and (e.props ->> 'app' = 'true' or e.props ->> 'method' = 'remote')
  and e.created_at < coalesce(
    (select min(i.first_install_at) from public.port_app_installs i where i.source <> 'backfill'),
    now()
  )
group by 1, 2
on conflict (port_slug, device_fingerprint) do nothing;

create or replace function private.port_install_count_rows()
returns table (
  port_slug text,
  installs bigint,
  last_install_at timestamptz
)
language sql
stable
security definer
set search_path = ''
as $$
  select
    d.port_slug,
    (
      count(distinct d.device_fingerprint) filter (where d.device_fingerprint is not null)
      + count(*) filter (where d.device_fingerprint is null)
    )::bigint as installs,
    max(d.installed_at) as last_install_at
  from (
    select v.port_slug, v.device_fingerprint, v.checked_at as installed_at
    from public.port_verifications v
    where v.moderation_status = 'approved'
      and v.source = 'install'
      and v.result in ('works', 'works_with_issues')
    union all
    select i.port_slug, i.device_fingerprint, i.last_install_at
    from public.port_app_installs i
  ) d
  group by d.port_slug
$$;

comment on function private.port_install_count_rows() is
  'Distinct devices that installed each port through the site (approved install rows) or the QuestPorts app. All versions. Does not return hashes.';

commit;
