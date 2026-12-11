import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { applyLiveInstallCounts, liveInstallCount, readInstallCountRows } from '../app/lib/liveInstallCounts'

describe('live install counts', () => {
  it('reads port_install_counts rows and skips bad ones', () => {
    expect(readInstallCountRows([
      { port_slug: 'bully-vr', installs: 10 },
      { port_slug: 'halocequest', installs: '155' },
      { port_slug: '', installs: 3 },
      { port_slug: 'x', installs: 'abc' },
      null
    ])).toEqual({ 'bully-vr': 10, halocequest: 155 })
    expect(readInstallCountRows(null)).toBeNull()
  })

  it('replaces the deploy-time counts and keeps a port missing from the view at its count', () => {
    const ports = [
      { slug: 'bully-vr', installs: 0 },
      { slug: 'halocequest', installs: 149 },
      { slug: 'no-installs', installs: 0 }
    ]
    const next = applyLiveInstallCounts(ports, { 'bully-vr': 10, halocequest: 155 })
    expect(next.map(p => p.installs)).toEqual([10, 155, 0])
    expect(next[2]).toBe(ports[2])
  })

  it('never lowers a count and returns the same array when nothing changed', () => {
    expect(liveInstallCount({ slug: 'a', installs: 7 }, { a: 5 })).toBe(7)
    const ports = [{ slug: 'a', installs: 7 }]
    expect(applyLiveInstallCounts(ports, { a: 7 })).toBe(ports)
  })

  it('refreshes the catalog and the port page after hydration', () => {
    const index = readFileSync(new URL('../app/pages/index.vue', import.meta.url), 'utf8')
    const detail = readFileSync(new URL('../app/pages/ports/[slug].vue', import.meta.url), 'utf8')
    expect(index).toContain('applyLiveInstallCounts(portsData.value, counts)')
    expect(detail).toContain('liveInstallCount(port.value, counts)')
  })
})
