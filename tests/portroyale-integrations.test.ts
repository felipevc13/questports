import { destinationDirForDroppedFile } from '../app/lib/dropPaths'
import { describe, expect, it } from 'vitest'
import { PORT_PACKAGE_CONFIGS } from '../app/data/portPackageMap'
import { PORT_SEARCH_ALIASES } from '../app/data/searchAliases'
import { INITIAL_PORTS } from '../app/data/mockPorts'
import { getDefaultFolderInfo, getPortCampaigns } from '../app/data/expansions'
import { refusesOneClickInstall } from '../app/lib/patchOnlyInstall'
import { readFileSync } from 'node:fs'
import { SYNC_OVERRIDES } from '../scripts/lib/portSyncTargets.js'
import { otherBuildsFor } from '../app/data/otherBuilds'

describe('Port Royale preliminary integrations', () => {
  const packages: Record<string, string> = {
    'forza-horizon-vr': 'studio.deimos.pinyonshift',
    'crash-bandicoot-launcher': 'io.github.matteo842.crashlauncher.runtime',
    '0ad-vr': 'com.bilko.zeroadvr',
    'warzone-2100-vr': 'net.wz2100.warzone2100.quest',
    'no-gravity-vr': 'com.bilko.nogravityvr'
  }
  it('matches the reviewed APK manifest ids and has search aliases', () => {
    for (const [slug, pkg] of Object.entries(packages)) {
      expect(PORT_PACKAGE_CONFIGS[slug]?.packageName).toBe(pkg)
      expect(PORT_SEARCH_ALIASES[slug]?.length).toBeGreaterThan(0)
    }
  })
  it('does not claim picker locations verify game files', () => {
    for (const slug of ['forza-horizon-vr', 'crash-bandicoot-launcher', '0ad-vr']) {
      expect(PORT_PACKAGE_CONFIGS[slug]?.folders?.[0]?.acceptance).toBe('confirm')
    }
  })
  it('makes GT4 Revisited the one-click build and keeps SgtBilko76 builds as other builds', () => {
    expect(PORT_PACKAGE_CONFIGS['gran-turismo-4-vr']?.packageName).toBe('org.gt4revisited.gt4r')
    expect(PORT_SEARCH_ALIASES['gran-turismo-4-vr']).toContain('gt4 revisited')
    const port = INITIAL_PORTS.find(p => p.slug === 'gran-turismo-4-vr')!
    expect(refusesOneClickInstall(port.slug, port.port_download_url)).toBe(false)
    expect(port.port_download_url).toBe('https://github.com/matt-pulsipher/GT4-revisited/releases/download/v0.2.0/gt4r-quest.apk')
    expect(otherBuildsFor('gran-turismo-4-vr').map(b => b.packageName)).toEqual(['online.portroyale.gt4hd', 'online.portroyale.gt4vr'])
    expect(SYNC_OVERRIDES[port.slug]).toBeUndefined()
  })
  it('keeps six offline rows and migration URLs aligned', () => {
    const sql = readFileSync(new URL('../supabase/migrations/20261126194000_portroyale_six_ports.sql', import.meta.url), 'utf8')
    for (const slug of Object.keys(packages)) {
      const port = INITIAL_PORTS.find(p => p.slug === slug)
      expect(port, slug).toBeDefined()
      expect(sql).toContain(`'${slug}'`)
      expect(sql).toContain(port!.port_download_url)
      expect(sql).toContain(port!.installation_guide.replace(/'/g, "''"))
      if (slug === 'no-gravity-vr') expect(port!.cover_image_url).toBe('https://questports-media.questports.workers.dev/covers/no-gravity-vr.jpg')
      else expect(port!.cover_image_url).toBe(`https://questports-media.questports.workers.dev/covers/${slug}.png`)
    }
    expect(sql).toContain('on conflict (slug) do nothing')
  })
  it('sends the GT4 disc image to Download, where the in-app picker finds it', () => {
    const gt4 = INITIAL_PORTS.find(p => p.slug === 'gran-turismo-4-vr')!
    expect(getPortCampaigns(gt4)).toHaveLength(1)
    expect(getDefaultFolderInfo(gt4).fullPath).toBe('/sdcard/Download/')
    expect(getDefaultFolderInfo(gt4).instruction).toContain('Choose a disc image')
    const page = readFileSync(new URL('../app/pages/ports/[slug].vue', import.meta.url), 'utf8')
    expect(page).not.toContain('gran-turismo-4-vr')
  })
  it('does not claim 0 A.D. requires a purchased PC game', () => {
    const page = readFileSync(new URL('../app/pages/ports/[slug].vue', import.meta.url), 'utf8')
    expect(page).toContain("port.slug === '0ad-vr' ? 'Free data ZIP from the port release; no purchase required'")
  })
  it('shows picker and data-folder instructions instead of generic folder-copy text', () => {
    for (const slug of ['forza-horizon-vr', 'crash-bandicoot-launcher']) {
      const port = INITIAL_PORTS.find(p => p.slug === slug)!
      expect(getDefaultFolderInfo(port).fullPath).toBe('/sdcard/Download/')
      expect(getDefaultFolderInfo(port).instruction).not.toContain('Drop the')
    }
    const port = INITIAL_PORTS.find(p => p.slug === '0ad-vr')!
    expect(getDefaultFolderInfo(port).fullPath).toBe('/sdcard/0AD/data/')
    expect(getDefaultFolderInfo(port).instruction).toContain('drag and drop its data folder')
    expect(getDefaultFolderInfo(port).instruction).toContain('file picker cannot select folders')
    expect(PORT_PACKAGE_CONFIGS['0ad-vr'].folders?.[0]?.targetPath).toBe('/sdcard/0AD/data/')
    expect(destinationDirForDroppedFile(getDefaultFolderInfo(port).fullPath, 'data/mods/public/file.txt', 'file.txt')).toBe('/sdcard/0AD/data/mods/public/')
  })
})
