import type { Port } from '~/types/port'

/**
 * The catalog and port pages are prerendered at deploy, so the install counts
 * baked into that HTML stop moving until the next deploy. After hydration the
 * browser reads public.port_install_counts and these helpers swap in the live
 * numbers. A failed read returns null and the prerendered counts stay.
 */

/** Rows of public.port_install_counts → slug → installs. Bad rows are skipped. */
export function readInstallCountRows(rows: unknown): Record<string, number> | null {
  if (!Array.isArray(rows)) return null
  const counts: Record<string, number> = {}
  for (const row of rows) {
    if (!row || typeof row !== 'object') continue
    const slug = (row as { port_slug?: unknown }).port_slug
    const raw = (row as { installs?: unknown }).installs
    const n = typeof raw === 'number' ? raw : typeof raw === 'string' ? Number(raw) : NaN
    if (typeof slug !== 'string' || !slug || !Number.isFinite(n) || n < 0) continue
    counts[slug] = Math.floor(n)
  }
  return counts
}

/**
 * The view only lists ports with at least one install, so a port missing from
 * a successful read has 0. A count never goes below the prerendered one: the
 * view is append-only, and a lower number means a stale or partial read.
 */
export function liveInstallCount(port: Pick<Port, 'slug' | 'installs'>, counts: Record<string, number>): number {
  const prerendered = port.installs ?? 0
  const live = counts[port.slug] ?? 0
  return Math.max(prerendered, live)
}

/** Same array when nothing changed, so watchers and re-sorts do not fire for nothing. */
export function applyLiveInstallCounts<T extends Pick<Port, 'slug' | 'installs'>>(ports: T[], counts: Record<string, number>): T[] {
  let changed = false
  const next = ports.map(port => {
    const installs = liveInstallCount(port, counts)
    if (installs === (port.installs ?? 0)) return port
    changed = true
    return { ...port, installs }
  })
  return changed ? next : ports
}
