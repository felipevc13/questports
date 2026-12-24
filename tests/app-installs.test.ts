import { readFileSync } from 'node:fs'
import { describe, expect, it, vi } from 'vitest'
import { appInstallFingerprint, appInstallSlug, recordAppInstall } from '../server/utils/appInstalls'
import type { AnalyticsInsertRow } from '../server/utils/analytics'

const row = (overrides: Partial<AnalyticsInsertRow> = {}): AnalyticsInsertRow => ({
  event: 'install_success',
  path: '/ports/halocequest',
  port_slug: 'halocequest',
  headset: null,
  referrer_host: null,
  country: null,
  device: 'tablet',
  browser: 'QuestPortsApp',
  webusb: false,
  visitor_hash: null,
  props: { app: true },
  ...overrides
})

describe('app install count', () => {
  it('counts a finished install inside the QuestPorts app', () => {
    expect(appInstallSlug(row())).toBe('halocequest')
    expect(appInstallSlug(row({ props: { app: true, recovered: true } }))).toBe('halocequest')
  })

  it('skips WebUSB installs, the simulator, other events, and the app installing itself', () => {
    expect(appInstallSlug(row({ props: null, browser: 'Chrome' }))).toBeNull()
    expect(appInstallSlug(row({ browser: 'Chrome' }))).toBeNull()
    expect(appInstallSlug(row({ event: 'install_click' }))).toBeNull()
    expect(appInstallSlug(row({ port_slug: null }))).toBeNull()
  })

  it('stores a salted hash, one row per port and device', async () => {
    const upsert = vi.fn(async () => ({ error: null }))
    const from = vi.fn(() => ({ upsert }))
    await recordAppInstall({ from } as never, { slug: 'halocequest', ip: '203.0.113.7', salt: 'salt', source: 'app' })
    expect(from).toHaveBeenCalledWith('port_app_installs')
    const [values, options] = upsert.mock.calls[0] as unknown as [Record<string, string>, unknown]
    expect(values.device_fingerprint).toMatch(/^[a-f0-9]{64}$/)
    expect(values.device_fingerprint).toBe(appInstallFingerprint('203.0.113.7', 'salt'))
    expect(JSON.stringify(values)).not.toContain('203.0.113.7')
    expect(values).toMatchObject({ port_slug: 'halocequest', source: 'app' })
    expect(options).toEqual({ onConflict: 'port_slug,device_fingerprint' })
  })

  it('never throws when the count cannot be written', async () => {
    const quiet = vi.spyOn(console, 'error').mockImplementation(() => {})
    const input = { slug: 'halocequest', ip: '203.0.113.7', salt: 'salt', source: 'remote' as const }
    await recordAppInstall(null, input)
    await recordAppInstall({ from: () => ({ upsert: async () => ({ error: { message: 'missing table' } }) }) } as never, input)
    await recordAppInstall({ from: () => { throw new Error('network') } } as never, input)
    expect(quiet).toHaveBeenCalledTimes(2)
    quiet.mockRestore()
  })

  it('keeps the counter table away from the browser roles', () => {
    const sql = readFileSync(new URL('../supabase/migrations/20261224180000_count_app_installs.sql', import.meta.url), 'utf8')
    expect(sql).toContain('alter table public.port_app_installs enable row level security')
    expect(sql).toContain('revoke all on table public.port_app_installs from public, anon, authenticated')
    expect(sql).not.toMatch(/grant [^;]*port_app_installs[^;]*anon/i)
  })
})
