import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { PORT_PACKAGE_CONFIGS, pcBuilderCardBody } from '../app/data/portPackageMap'

describe('PC builder card text', () => {
  it('keeps the Rockstar text for the GTA ports only', () => {
    expect(pcBuilderCardBody('gta-sa-vr-quest')).toContain('Rockstar')
    expect(pcBuilderCardBody('vice-city-vr-quest')).toContain('Rockstar')
    for (const [slug, cfg] of Object.entries(PORT_PACKAGE_CONFIGS)) {
      if (cfg.installType !== 'pc_builder_required' || slug.includes('gta') || slug.includes('vice-city')) continue
      expect(pcBuilderCardBody(slug), slug).not.toContain('Rockstar')
    }
  })
  it('shows the port guidance for the new builder ports', () => {
    expect(pcBuilderCardBody('splatquest')).toContain('SplatQuest Builder')
    expect(pcBuilderCardBody('mario-kart-arcade-gp-vr')).toContain('COMPILAR-APK.bat')
  })
  it('is used by both install cards', () => {
    for (const file of ['../app/pages/ports/[slug].vue', '../app/components/AppBridgeInstall.vue']) {
      const src = readFileSync(new URL(file, import.meta.url), 'utf8')
      expect(src).not.toContain('Due to Rockstar Games copyright')
      expect(src).toContain('pcBuilderCardBody(')
    }
  })
})
