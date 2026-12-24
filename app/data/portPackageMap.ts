import type { Port, PortCategory, PortWorkflowType } from '~/types/port'
export type { PortWorkflowType }

export type InstallType = 'direct_apk' | 'apk_and_assets' | 'pc_builder_required'

/**
 * expected — every expectedFiles entry must be present (a matching extension is not enough).
 * expected-or-extension — all expected files, or any file matching fileExtensionPattern.
 * any-file — a non-empty listing is enough. Used only where no sentinel filename exists.
 * confirm — USB cannot prove the install. The card asks the player to confirm.
 */
export type FolderAcceptance = 'expected' | 'expected-or-extension' | 'any-file' | 'confirm'

export interface PortFolderRequirement {
  id: string
  name: string
  folderName: string
  targetPath: string
  altPaths?: string[]
  /** When set, this folder is the check for that campaign tab only. */
  campaignId?: string
  required: boolean
  expectedFiles?: string[]
  fileExtensionPattern?: string
  acceptance?: FolderAcceptance
  description?: string
}

export interface FolderCheckResult {
  folderDef: PortFolderRequirement
  status: 'ready' | 'incomplete' | 'missing' | 'unreadable'
  detectedPath: string
  filesFound: string[]
  missingExpectedFiles: string[]
  /** A candidate path existed but Android blocked the listing. */
  listingDenied: boolean
  /** Player must confirm. Set for confirm-only games and for unreadable required paths. */
  needsUserConfirm: boolean
}

export interface PortPackageConfig {
  slug: string
  packageName: string
  altPackages?: string[]
  installType: InstallType
  workflowType?: PortWorkflowType
  criticalFiles: string[]
  fileGuidance?: string
  sourceStoreName?: 'Steam' | 'GOG' | 'Nintendo Wii Disc' | 'Itch.io' | 'Other'
  pcToolName?: string
  targetPath?: string
  altPaths?: string[]
  romExtensions?: string[]
  romDirectories?: string[]
  folders?: PortFolderRequirement[]
}

/** Disc languages Metal Gear Solid VR reads under /sdcard/languages/. English is the USA set. */
export const MGS_DISC_LANGUAGES = [
  { id: 'english', name: 'English', base: true, discs: 'USA' },
  { id: 'spanish', name: 'Spanish', base: false, discs: 'Spain' },
  { id: 'french', name: 'French', base: false, discs: 'France' },
  { id: 'german', name: 'German', base: false, discs: 'Germany' },
  { id: 'italian', name: 'Italian', base: false, discs: 'Italy' },
  { id: 'japanese', name: 'Japanese', base: false, discs: 'Japan' }
] as const

function mgsLanguageFolder(language: (typeof MGS_DISC_LANGUAGES)[number]): PortFolderRequirement {
  return {
    id: `mgs_${language.id}`,
    name: `${language.name} discs`,
    folderName: language.name,
    targetPath: `/sdcard/languages/${language.name}/`,
    campaignId: language.id,
    required: language.base,
    fileExtensionPattern: '\\.(bin|cue)$',
    description: `.bin and .cue from both ${language.discs} discs. Do not copy the zip.`
  }
}

export const PORT_PACKAGE_CONFIGS: Record<string, PortPackageConfig> = {
  'forza-horizon-vr': {
    slug: 'forza-horizon-vr',
    packageName: 'studio.deimos.pinyonshift',
    installType: 'apk_and_assets',
    workflowType: 'emulator_roms',
    criticalFiles: [],
    fileGuidance: 'Copy the extracted game folder from your own US Forza Horizon disc to the headset (for example Download), then select it in Choose folder. The headset builds the game on first start; allow 25–35 minutes and about 12 GB free. This version does not accept an ISO directly.',
    targetPath: '/sdcard/Download/',
    folders: [{ id: 'forza_folder', name: 'Extracted US disc folder', folderName: 'Download', targetPath: '/sdcard/Download/', required: true, acceptance: 'confirm', description: 'Select your extracted US disc folder in the app; Download is only an example location.' }]
  },
  'crash-bandicoot-launcher': {
    slug: 'crash-bandicoot-launcher',
    packageName: 'io.github.matteo842.crashlauncher.runtime',
    installType: 'apk_and_assets',
    workflowType: 'emulator_roms',
    criticalFiles: [],
    fileGuidance: 'Select your own Crash Bandicoot NTSC-U (SCUS-94900) disc dump as .chd or matching .cue and .bin. Copy it to the headset, for example Download, and grant all-files access.',
    targetPath: '/sdcard/Download/',
    folders: [{ id: 'crash_disc', name: 'Crash Bandicoot NTSC-U disc', folderName: 'Download', targetPath: '/sdcard/Download/', required: true, acceptance: 'confirm', description: 'Select your own NTSC-U SCUS-94900 .chd or .cue plus .bin in the app; Download is an example location.' }]
  },
  '0ad-vr': {
    slug: '0ad-vr',
    packageName: 'com.bilko.zeroadvr',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Download the separate 0 A.D. VR data ZIP from the same release, extract it and copy its 0AD folder to the root of internal storage, so /sdcard/0AD/data/ exists. Grant all-files access.',
    targetPath: '/sdcard/0AD/data/',
    folders: [{ id: '0ad_data', name: '0 A.D. game data', folderName: 'data', targetPath: '/sdcard/0AD/data/', required: true, acceptance: 'confirm', description: 'Extract the release ZIP and drop its data folder into /sdcard/0AD/data/.' }]
  },
  'warzone-2100-vr': {
    slug: 'warzone-2100-vr',
    packageName: 'net.wz2100.warzone2100.quest',
    installType: 'direct_apk',
    workflowType: 'direct',
    criticalFiles: [],
    fileGuidance: 'The APK includes the full game and campaign videos. The first launch unpacks the data and takes about a minute.'
  },
  'no-gravity-vr': {
    slug: 'no-gravity-vr',
    packageName: 'com.bilko.nogravityvr',
    installType: 'direct_apk',
    workflowType: 'direct',
    criticalFiles: [],
    fileGuidance: 'The full game is included in the APK. Its first launch unpacks the game data.'
  },
  rtcwquest: {
    slug: 'rtcwquest',
    packageName: 'com.drbeef.rtcwquest',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: ['Main/pak0.pk3', 'Main/sp_pak1.pk3', 'Main/sp_pak2.pk3', 'Main/sp_pak3.pk3', 'Main/sp_pak4.pk3'],
    fileGuidance: 'Copy the full-game pk3 set (pak0.pk3 and sp_pak1.pk3 through sp_pak4.pk3) into /sdcard/RTCWQuest/Main/. The first launch copies a demo pak0.pk3 there, so pak0.pk3 alone is not the full game.',
    sourceStoreName: 'Steam',
    targetPath: '/sdcard/RTCWQuest/',
    folders: [
      {
        id: 'rtcw_main',
        name: 'RTCW Main Assets',
        folderName: 'Main',
        targetPath: '/sdcard/RTCWQuest/Main/',
        altPaths: ['/sdcard/RTCWQuest/main/'],
        required: true,
        acceptance: 'expected',
        expectedFiles: ['pak0.pk3', 'sp_pak1.pk3', 'sp_pak2.pk3', 'sp_pak3.pk3', 'sp_pak4.pk3'],
        description: 'Full-game single-player pk3 set. The demo pak0.pk3 the app copies on first launch is not enough.'
      }
    ]
  },
  lambda1vr: {
    slug: 'lambda1vr',
    packageName: 'com.drbeef.lambda1vr',
    altPackages: ['mod.drbeef.lambda1vr', 'su.xash.oldroot', 'su.xash.engine'],
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: ['valve/liblist.gam'],
    fileGuidance: 'In Steam, open Half-Life, then Properties, then Betas, and select steam_legacy ("Pre-25th Anniversary Build"). Let it update, then copy the valve folder contents into /sdcard/xash/valve/. A Steam install includes liblist.gam and loose files; it does not include the old WON pak0.pak. The current public build is reported broken (hl-paker README, 2025-04-04; r/TeamBeef pinned post).',
    sourceStoreName: 'Steam',
    targetPath: '/sdcard/xash/',
    folders: [
      {
        id: 'valve',
        name: 'Half-Life 1 Core (valve)',
        folderName: 'valve',
        targetPath: '/sdcard/xash/valve/',
        required: true,
        acceptance: 'expected',
        expectedFiles: ['liblist.gam'],
        description: 'Steam Half-Life valve folder from the steam_legacy beta ("Pre-25th Anniversary Build"). liblist.gam is the loose game descriptor; pak0.pak is not part of a Steam install.'
      },
      {
        id: 'bshift',
        name: 'Blue Shift Expansion (bshift)',
        folderName: 'bshift',
        targetPath: '/sdcard/xash/bshift/',
        campaignId: 'bshift',
        required: false,
        expectedFiles: ['bshift.pak'],
        description: 'Optional Blue Shift campaign files'
      },
      {
        id: 'gearbox',
        name: 'Opposing Force (gearbox)',
        folderName: 'gearbox',
        targetPath: '/sdcard/xash/gearbox/',
        campaignId: 'opfor',
        required: false,
        expectedFiles: ['opfor.pak'],
        description: 'Optional Opposing Force campaign files'
      }
    ]
  },
  doom3quest: {
    slug: 'doom3quest',
    packageName: 'com.drbeef.doom3quest',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: ['base/game00.pk4', 'base/pak000.pk4', 'base/pak008.pk4'],
    fileGuidance: 'From the original Doom 3 base folder (Steam install folder "Doom 3", not DOOM 3 BFG Edition), copy game00.pk4–game03.pk4 and pak000.pk4–pak008.pk4 into /sdcard/Doom3Quest/base/. BFG Edition does not work.',
    sourceStoreName: 'Steam',
    targetPath: '/sdcard/Doom3Quest/',
    folders: [
      {
        id: 'd3_base',
        name: 'Doom 3 Base Assets',
        folderName: 'base',
        targetPath: '/sdcard/Doom3Quest/base/',
        required: true,
        acceptance: 'expected',
        expectedFiles: [
          'game00.pk4', 'game01.pk4', 'game02.pk4', 'game03.pk4',
          'pak000.pk4', 'pak001.pk4', 'pak002.pk4', 'pak003.pk4', 'pak004.pk4',
          'pak005.pk4', 'pak006.pk4', 'pak007.pk4', 'pak008.pk4'
        ],
        description: 'Original Doom 3 base pk4 set. The port pak399.pk4 and BFG Edition files do not count.'
      },
      {
        id: 'd3_d3xp',
        name: 'Resurrection of Evil (d3xp)',
        folderName: 'd3xp',
        targetPath: '/sdcard/Doom3Quest/d3xp/',
        campaignId: 'd3xp',
        required: false,
        expectedFiles: ['pak000.pk4'],
        description: 'Optional RoE expansion pack'
      }
    ]
  },
  questzdoom: {
    slug: 'questzdoom',
    packageName: 'com.drbeef.questzdoom',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: ['wads/doom.wad'],
    fileGuidance: 'Place DOOM.WAD, DOOM2.WAD, or other IWADs in QuestZDoom/wads.',
    sourceStoreName: 'Steam',
    targetPath: '/sdcard/QuestZDoom/',
    folders: [
      {
        id: 'qzdoom_wads',
        name: 'Doom IWADs & PWADs',
        folderName: 'wads',
        targetPath: '/sdcard/QuestZDoom/wads/',
        required: true,
        fileExtensionPattern: '\.wad$',
        description: 'DOOM.WAD, DOOM2.WAD, PLUTONIA.WAD or TNT.WAD'
      },
      {
        id: 'qzdoom_mods',
        name: 'Mods & TC Packs',
        folderName: 'mods',
        targetPath: '/sdcard/QuestZDoom/mods/',
        required: false,
        fileExtensionPattern: '\.(pk3|wad|zip)$',
        description: 'Custom gameplay mods like Brutal Doom'
      }
    ]
  },
  jkxr: {
    slug: 'jkxr',
    packageName: 'com.drbeef.jkxr',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: ['base/assets0.pk3'],
    fileGuidance: 'Copy your Steam JK2 "base" directory into JKXR/base.',
    sourceStoreName: 'Steam',
    targetPath: '/sdcard/JKXR/',
    folders: [
      {
        id: 'jk2_base',
        name: 'Jedi Outcast Assets',
        folderName: 'base',
        targetPath: '/sdcard/JKXR/base/',
        required: true,
        expectedFiles: ['assets0.pk3'],
        fileExtensionPattern: '\.pk3$',
        description: 'Original Jedi Knight II data files'
      }
    ]
  },
  // Application.mk builds only yquake2_game (libyquake2_game.so). The rogue and
  // xatrix branches in system.c are commented out, so mission packs would load
  // maps with base-game logic. The engine chdirs to /sdcard and can only switch
  // games through commandline.txt. Those packs are not offered here.
  quake2quest: {
    slug: 'quake2quest',
    packageName: 'com.drbeef.quake2quest',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: ['pak0.pak', 'pak1.pak', 'pak2.pak'],
    fileGuidance: 'Copy the original Quake 2 baseq2 pak0.pak, pak1.pak, and pak2.pak into /sdcard/Quake2Quest/ (the folder itself, not a baseq2 subfolder, and not rerelease/). The first launch copies a shareware pak0.pak plus pak6.pak and pak99.pak there, so those files alone are not the full game.',
    sourceStoreName: 'Steam',
    targetPath: '/sdcard/Quake2Quest/',
    folders: [
      {
        id: 'q2_base',
        name: 'Quake II Base Data',
        folderName: 'Quake2Quest',
        targetPath: '/sdcard/Quake2Quest/',
        required: true,
        acceptance: 'expected',
        expectedFiles: ['pak0.pak', 'pak1.pak', 'pak2.pak'],
        description: 'Original Quake II pak0.pak, pak1.pak, and pak2.pak in the Quake2Quest folder. Shareware pak0.pak is not enough.'
      }
    ]
  },
  preyvr: {
    slug: 'preyvr',
    packageName: 'com.lvonasek.preyvr',
    altPackages: ['com.drbeef.preyvr'],
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: ['preybase/pak000.pk4'],
    fileGuidance: 'Copy all .pk4 files from the original Prey (2006) prey/base folder into /sdcard/preyvr/preybase/.',
    sourceStoreName: 'Steam',
    targetPath: '/sdcard/preyvr/',
    folders: [
      {
        id: 'prey_base',
        name: 'Prey 2006 Assets',
        folderName: 'preybase',
        targetPath: '/sdcard/preyvr/preybase/',
        altPaths: [
          '/sdcard/PreyVR/base/',
          '/sdcard/preyvr/preybase/',
          '/sdcard/preyvr/base/',
          '/sdcard/PreyVR/preybase/',
          '/sdcard/Android/data/com.lvonasek.preyvr/files/preybase/',
          '/sdcard/Android/data/com.drbeef.preyvr/files/base/'
        ],
        required: true,
        expectedFiles: ['pak000.pk4'],
        fileExtensionPattern: '\\.pk4$',
        description: 'Original Prey 2006 PC assets'
      }
    ]
  },
  beefraiderxr: {
    slug: 'beefraiderxr',
    packageName: 'com.drbeef.beefraiderxr',
    altPackages: ['com.teambeef.beefraiderxr'],
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: ['data/LEVEL1.PHD'],
    fileGuidance: 'Copy your original Tomb Raider 1 data files into BeefRaiderXR.',
    sourceStoreName: 'Steam',
    targetPath: '/sdcard/BeefRaiderXR/',
    folders: [
      {
        id: 'tr1_data',
        name: 'Tomb Raider 1 Data',
        folderName: 'data',
        targetPath: '/sdcard/BeefRaiderXR/data/',
        required: true,
        fileExtensionPattern: '\.(phd|psx)$',
        description: 'Level and sound files from Tomb Raider 1'
      }
    ]
  },
  quakequest: {
    slug: 'quakequest',
    packageName: 'com.drbeef.quakequest',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: ['id1/pak0.pak', 'id1/pak1.pak'],
    fileGuidance: 'Copy the original Quake id1 pak0.pak and pak1.pak into /sdcard/QuakeQuest/id1/. Do not use rerelease/id1. The first launch copies a shareware pak0.pak, so pak0.pak alone is not the full game.',
    sourceStoreName: 'Steam',
    targetPath: '/sdcard/QuakeQuest/',
    folders: [
      {
        id: 'q1_id1',
        name: 'Quake 1 Base Data (id1)',
        folderName: 'id1',
        targetPath: '/sdcard/QuakeQuest/id1/',
        required: true,
        acceptance: 'expected',
        expectedFiles: ['pak0.pak', 'pak1.pak'],
        description: 'Original Quake id1 pak0.pak and pak1.pak. Shareware pak0.pak and the rerelease pak are not the full game.'
      }
    ]
  },
  razexr: {
    slug: 'razexr',
    packageName: 'com.drbeef.razexr',
    altPackages: ['com.teambeef.razexr'],
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: ['duke3d.grp', 'blood.rff', 'sw.grp'],
    fileGuidance: 'Copy duke3d.grp, blood.rff, or sw.grp into RazeXR/duke3d, RazeXR/blood, and RazeXR/sw, or place those files directly in the RazeXR root. The upstream README does not name a folder; both layouts are accepted.',
    sourceStoreName: 'Steam',
    targetPath: '/sdcard/RazeXR/',
    folders: [
      {
        id: 'raze_duke',
        name: 'Duke Nukem 3D',
        folderName: 'duke3d',
        targetPath: '/sdcard/RazeXR/duke3d/',
        altPaths: ['/sdcard/RazeXR/'],
        campaignId: 'duke3d',
        required: true,
        expectedFiles: ['duke3d.grp'],
        description: 'Duke Nukem 3D GRP in the duke3d subfolder or the RazeXR root'
      },
      {
        id: 'raze_blood',
        name: 'Blood',
        folderName: 'blood',
        targetPath: '/sdcard/RazeXR/blood/',
        altPaths: ['/sdcard/RazeXR/'],
        campaignId: 'blood',
        required: false,
        expectedFiles: ['blood.rff'],
        description: 'Blood RFF in the blood subfolder or the RazeXR root'
      },
      {
        id: 'raze_sw',
        name: 'Shadow Warrior',
        folderName: 'sw',
        targetPath: '/sdcard/RazeXR/sw/',
        altPaths: ['/sdcard/RazeXR/'],
        campaignId: 'sw',
        required: false,
        expectedFiles: ['sw.grp'],
        description: 'Shadow Warrior GRP in the sw subfolder or the RazeXR root'
      }
    ]
  },
  csvr: {
    slug: 'csvr',
    packageName: 'com.lvonasek.csvr',
    altPackages: ['com.teambeef.csvr'],
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: ['cstrike/cstrike.wad'],
    fileGuidance: 'Copy your Steam Counter-Strike 1.6 "cstrike" folder into xash/cstrike.',
    sourceStoreName: 'Steam',
    targetPath: '/sdcard/xash/',
    folders: [
      {
        id: 'csvr_cstrike',
        name: 'Counter-Strike 1.6 Data (cstrike)',
        folderName: 'cstrike',
        targetPath: '/sdcard/xash/cstrike/',
        required: true,
        expectedFiles: ['cstrike.wad'],
        description: 'Original CS 1.6 assets from Steam'
      }
    ]
  },
  hexen2vr: {
    slug: 'hexen2vr',
    packageName: 'com.uhexen2.vhexen2',
    altPackages: ['com.alexnax.vhexen2'],
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: ['data1/pak0.pak'],
    fileGuidance: 'Copy Hexen II "data1" pak files into Hexen2VR/data1.',
    sourceStoreName: 'Steam',
    targetPath: '/sdcard/Hexen2VR/',
    folders: [
      {
        id: 'hexen2_data1',
        name: 'Hexen II Base (data1)',
        folderName: 'data1',
        targetPath: '/sdcard/Hexen2VR/data1/',
        required: true,
        expectedFiles: ['pak0.pak'],
        fileExtensionPattern: '\.pak$',
        description: 'Hexen II game data archives'
      }
    ]
  },
  galaxyquest: {
    slug: 'galaxyquest',
    packageName: 'com.galaxy.quest',
    installType: 'apk_and_assets',
    workflowType: 'smart_converter',
    criticalFiles: ['sys/fst.bin'],
    fileGuidance: 'Cook the disc, then push with tools/push_data.py. The app reads /sdcard/Android/data/com.galaxy.quest/files/game/ and looks for sys/fst.bin. /sdcard/GalaxyQuest/ still counts if that folder was chosen earlier. If USB cannot list Android/data, confirm after the push.',
    sourceStoreName: 'Nintendo Wii Disc',
    targetPath: '/sdcard/Android/data/com.galaxy.quest/files/game/',
    altPaths: ['/sdcard/GalaxyQuest/'],
    folders: [
      {
        id: 'gq_sys',
        name: 'Converted system table (sys)',
        folderName: 'sys',
        targetPath: '/sdcard/Android/data/com.galaxy.quest/files/game/sys/',
        altPaths: ['/sdcard/GalaxyQuest/sys/'],
        required: true,
        expectedFiles: ['fst.bin'],
        description: 'sys/fst.bin from the cooked game folder. push_data.py refuses a folder without it.'
      }
    ]
  },
  citravr: {
    slug: 'citravr',
    packageName: 'org.citra.citra_emu',
    altPackages: ['com.retro.citravr', 'org.citra.citra_vr'],
    installType: 'direct_apk',
    workflowType: 'emulator_roms',
    criticalFiles: [],
    fileGuidance: 'CitraVR needs a 3DS game. It lists .3ds, .cci, .cxi, .app, .3dsx, and the compressed .zcci/.zcxi/.z3dsx forms, plus homebrew .elf/.axf. The loader also accepts .cia/.zcia (those are installed, not shown as loose ROMs). Put them in /sdcard/CitraVR/roms/ and choose that folder in Select Game Directory. The backup wiki’s example folder /sdcard/3DS Games is detected too. A text file does not count.',
    sourceStoreName: 'Other',
    targetPath: '/sdcard/CitraVR/',
    romExtensions: ['.3ds', '.3dsx', '.cci', '.cxi', '.cia', '.app', '.axf', '.elf', '.z3dsx', '.zcci', '.zcxi', '.zcia'],
    romDirectories: ['/sdcard/CitraVR/roms/', '/sdcard/3DS Games/'],
    folders: [
      {
        id: 'citra_roms',
        name: 'Nintendo 3DS ROMs',
        folderName: 'roms',
        targetPath: '/sdcard/CitraVR/roms/',
        altPaths: ['/sdcard/3DS Games/'],
        required: true,
        fileExtensionPattern: '\\.(3ds|3dsx|cci|cxi|cia|app|axf|elf|z3dsx|zcci|zcxi|zcia)$',
        description: '3DS ROM CitraVR can open (.3ds, .cci, .cxi, .cia, .app, .3dsx, and compressed variants)'
      }
    ]
  },
  'ppsspp-vr': {
    slug: 'ppsspp-vr',
    packageName: 'org.ppsspp.ppssppvr',
    altPackages: ['org.ppsspp.ppsspp'],
    installType: 'direct_apk',
    workflowType: 'emulator_roms',
    criticalFiles: [],
    fileGuidance: 'PPSSPP VR needs a PSP game. The game browser accepts .iso, .cso, .pbp, and .chd in the memstick PSP/GAME folder, which is /sdcard/PSP/GAME/ when the memory stick is internal storage. A text file does not count. Homebrew .elf/.prx and .ppdmp dumps are ignored here.',
    sourceStoreName: 'Other',
    targetPath: '/sdcard/PSP/',
    romExtensions: ['.iso', '.cso', '.pbp', '.chd'],
    romDirectories: ['/sdcard/PSP/GAME/'],
    folders: [
      {
        id: 'psp_games',
        name: 'PSP Games',
        folderName: 'GAME',
        targetPath: '/sdcard/PSP/GAME/',
        required: true,
        fileExtensionPattern: '\\.(iso|cso|pbp|chd)$',
        description: 'PSP game in /sdcard/PSP/GAME (.iso, .cso, .pbp, or .chd)'
      }
    ]
  },
  winlatorxr: {
    slug: 'winlatorxr',
    packageName: 'com.winlator.cmod',
    altPackages: ['com.winlator', 'com.winlator.xr'],
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Install the APK, then copy Windows game folders or .exe installers into /sdcard/Download/ and launch them from WinlatorXR.',
    sourceStoreName: 'Other',
    targetPath: '/sdcard/Download/',
    folders: [
      {
        id: 'winlator_games',
        name: 'Windows Game Files',
        folderName: 'Download',
        targetPath: '/sdcard/Download/',
        required: true,
        fileExtensionPattern: '\\.(exe|msi)$',
        description: 'PC game folders or Windows installers'
      }
    ]
  },
  questcraft: {
    slug: 'questcraft',
    packageName: 'com.qcxr.qcxr',
    installType: 'direct_apk',
    workflowType: 'direct',
    criticalFiles: [],
    fileGuidance: 'Direct sideload! Sign in with your official Minecraft/Microsoft account directly on your Quest.',
    sourceStoreName: 'Other'
  },
  simpsonshitrun: {
    slug: 'simpsonshitrun',
    packageName: 'com.simpsonsHitAndRun.vr',
    altPackages: ['com.kote.sharvr', 'com.simpsonshitrun.vr'],
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: ['Simpsons.exe', 'art/frontend/scenedata/frontend.p3d'],
    fileGuidance: 'Copy your legally owned The Simpsons: Hit & Run PC installation files into SimpsonsHitRun/ on Quest storage.',
    sourceStoreName: 'Other',
    targetPath: '/sdcard/SimpsonsHitRun/',
    altPaths: ['/sdcard/SHAR/'],
    folders: [
      {
        id: 'shar_art',
        name: 'Art & Models',
        folderName: 'art',
        targetPath: '/sdcard/SimpsonsHitRun/art/',
        altPaths: ['/sdcard/SHAR/art/'],
        required: true,
        fileExtensionPattern: '\\.p3d$',
        description: 'Original Hit & Run art resources'
      },
      {
        id: 'shar_sound',
        name: 'Sound & Music',
        folderName: 'sound',
        targetPath: '/sdcard/SimpsonsHitRun/sound/',
        altPaths: ['/sdcard/SHAR/sound/'],
        required: true,
        fileExtensionPattern: '\\.rcf$',
        description: 'Hit & Run audio dialogues and music'
      }
    ]
  },
  'gta-sa-vr-quest': {
    slug: 'gta-sa-vr-quest',
    packageName: 'com.rockstargames.gtasa',
    altPackages: ['com.gtasa.vr'],
    installType: 'pc_builder_required',
    workflowType: 'obb_extractor',
    pcToolName: 'BUILD_AND_INSTALL.bat / .sh',
    criticalFiles: ['assets/texdb/gta3.img'],
    fileGuidance: 'The build script pushes game data to /sdcard/savr/data_main/assets/ (texdb/gta3.img) and audio to /sdcard/Android/data/com.rockstargames.gtasa/files/audio/. If USB cannot list Android/data, confirm after the installer finishes.',
    sourceStoreName: 'Other',
    targetPath: '/sdcard/savr/data_main/',
    folders: [
      {
        id: 'gtasa_texdb',
        name: 'Game data (texdb)',
        folderName: 'texdb',
        targetPath: '/sdcard/savr/data_main/assets/texdb/',
        campaignId: 'base',
        required: true,
        expectedFiles: ['gta3.img'],
        description: 'texdb/gta3.img inside /sdcard/savr/data_main/assets/'
      },
      {
        id: 'gtasa_audio',
        name: 'Audio Streams & SFX',
        folderName: 'audio',
        targetPath: '/sdcard/Android/data/com.rockstargames.gtasa/files/audio/',
        campaignId: 'base',
        required: true,
        expectedFiles: ['streams'],
        description: 'Audio tree under the GTA SA app files/audio directory'
      }
    ]
  },
  'vice-city-vr-quest': {
    slug: 'vice-city-vr-quest',
    packageName: 'com.miamivr.quest',
    altPackages: ['com.revc.miamivr', 'com.rockstargames.gtavc'],
    installType: 'pc_builder_required',
    workflowType: 'obb_extractor',
    pcToolName: 'BUILD_AND_INSTALL.bat / .sh',
    criticalFiles: ['models/gta3.img', 'TEXT/american.gxt'],
    fileGuidance: 'Launch Vice City VR once before copying anything. Do not create Android/data/com.miamivr.quest/files yourself — the first launch creates it. Game data then belongs in files/gamedata/ (models/gta3.img and TEXT/american.gxt). If USB cannot list Android/data, confirm after the installer finishes.',
    sourceStoreName: 'Other',
    targetPath: '/sdcard/Android/data/com.miamivr.quest/files/gamedata/',
    folders: [
      {
        id: 'gtavc_models',
        name: 'Models (gta3.img)',
        folderName: 'models',
        targetPath: '/sdcard/Android/data/com.miamivr.quest/files/gamedata/models/',
        required: true,
        expectedFiles: ['gta3.img'],
        description: 'models/gta3.img under files/gamedata/'
      },
      {
        id: 'gtavc_text',
        name: 'Text (american.gxt)',
        folderName: 'TEXT',
        targetPath: '/sdcard/Android/data/com.miamivr.quest/files/gamedata/TEXT/',
        required: true,
        expectedFiles: ['american.gxt'],
        description: 'TEXT/american.gxt under files/gamedata/'
      }
    ]
  },
  questsam: {
    slug: 'questsam',
    packageName: 'com.github.maranone.questsam',
    altPackages: ['com.maranone.questsam'],
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: ['SE1_00.gro'],
    fileGuidance: 'Copy Serious Sam .gro archives into Android/data/com.github.maranone.questsam/files (the default ADB destination) or the legacy /sdcard/questsam folder. The game treats the folder that contains SE1_00.gro as home and also finds that file under Download/Serious Sam/TSE. A different .gro does not count.',
    sourceStoreName: 'Steam',
    targetPath: '/sdcard/Android/data/com.github.maranone.questsam/files/',
    altPaths: ['/sdcard/questsam/', '/sdcard/Download/Serious Sam/TSE/'],
    folders: [
      {
        id: 'sam_gro',
        name: 'Serious Sam GRO Archives',
        folderName: 'files',
        targetPath: '/sdcard/Android/data/com.github.maranone.questsam/files/',
        altPaths: [
          '/sdcard/questsam/',
          '/sdcard/QuestSam/',
          '/sdcard/Download/Serious Sam/TSE/'
        ],
        required: true,
        expectedFiles: ['SE1_00.gro'],
        description: 'SE1_00.gro in the app files directory, legacy questsam folder, or Download/Serious Sam/TSE'
      }
    ]
  },
  'time-crisis-vr': {
    slug: 'time-crisis-vr',
    packageName: 'org.timecrisis.quest',
    altPackages: ['com.fabulousmachine.timecrisis'],
    installType: 'direct_apk',
    workflowType: 'direct',
    criticalFiles: [],
    fileGuidance: 'The release APK bundles the Time Crisis ROM set and prepares it on first start. Install the APK and launch. A separate ROM import is only for an optional ROM-free build, which this catalog does not ask for.',
    sourceStoreName: 'Other'
  },
  'time-crisis-2-vr': {
    slug: 'time-crisis-2-vr',
    packageName: 'org.timecrisis2.arcadevr',
    installType: 'direct_apk',
    workflowType: 'direct',
    criticalFiles: [],
    fileGuidance: 'The release APK bundles the Time Crisis II ROM set, same as Time Crisis VR. Install the APK and launch. It is a separate package from Time Crisis VR, so no game-data copy step.',
    sourceStoreName: 'Other'
  },
  primedgun: {
    slug: 'primedgun',
    packageName: 'org.primedgun.primedgun.quest',
    altPackages: ['org.dolphinemu.dolphinvr.prime'],
    installType: 'direct_apk',
    workflowType: 'emulator_roms',
    criticalFiles: [],
    fileGuidance: 'PrimedGun needs a Metroid Prime (USA) GameCube disc image. The Quest file list accepts .iso (including .nkit.iso), .gcm, .ciso, .gcz, .rvz, .wia, .wbfs, .tgc, and .nfs. Put the disc in /sdcard/PrimedGun/ and pick it in the launcher. Homebrew .dol/.elf, .wad, .json, and a stray text file do not count.',
    sourceStoreName: 'Other',
    romExtensions: ['.iso', '.gcm', '.ciso', '.gcz', '.rvz', '.wia', '.wbfs', '.tgc', '.nfs'],
    romDirectories: ['/sdcard/PrimedGun/'],
    folders: [
      {
        id: 'prime_roms',
        name: 'Metroid Prime GameCube disc',
        folderName: 'PrimedGun',
        targetPath: '/sdcard/PrimedGun/',
        required: true,
        fileExtensionPattern: '\\.(iso|gcm|ciso|gcz|rvz|wia|wbfs|tgc|nfs)$',
        description: 'GameCube disc image (.iso, .nkit.iso, .gcm, .ciso, .gcz, .rvz, .wia, .wbfs, .tgc, .nfs)'
      }
    ]
  },
  astroquest: {
    slug: 'astroquest',
    packageName: 'com.astrobotquest.vrhost',
    altPackages: ['com.community.astroquest'],
    installType: 'apk_and_assets',
    workflowType: 'emulator_roms',
    criticalFiles: [],
    fileGuidance: 'Requires a dumped copy of ASTRO BOT Rescue Mission (PS4 CUSA12392). Place the unpacked folder or .pkg in the games directory.',
    sourceStoreName: 'Other',
    targetPath: '/sdcard/Android/data/com.astrobotquest.vrhost/files/',
    romExtensions: ['.pkg'],
    romDirectories: ['/sdcard/Android/data/com.astrobotquest.vrhost/files/games/'],
    folders: [
      {
        id: 'astro_games',
        name: 'ASTRO BOT PS4 Dump',
        folderName: 'games',
        targetPath: '/sdcard/Android/data/com.astrobotquest.vrhost/files/games/',
        required: true,
        description: 'Unpacked CUSA12392 dump folder or .pkg'
      }
    ]
  },
  sourcevr: {
    slug: 'sourcevr',
    packageName: 'com.sourcevrport.hl2vr',
    altPackages: ['com.nillerusr.sourcevr', 'com.valvesoftware.sourcevr', 'com.nillerusr.sourcemod'],
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: ['hl2/gameinfo.txt'],
    fileGuidance: 'Copy your Steam "Half-Life 2" (hl2 folder) or Portal assets into SourceVRPort/common.',
    sourceStoreName: 'Steam',
    targetPath: '/sdcard/SourceVRPort/',
    folders: [
      {
        id: 'hl2_data',
        name: 'Half-Life 2 Data (hl2)',
        folderName: 'hl2',
        targetPath: '/sdcard/SourceVRPort/common/hl2/',
        campaignId: 'hl2',
        required: true,
        expectedFiles: ['gameinfo.txt'],
        description: 'Official Half-Life 2 assets from Steam'
      },
      {
        id: 'hl2_ep1',
        name: 'Episode One',
        folderName: 'episodic',
        targetPath: '/sdcard/SourceVRPort/common/episodic/',
        campaignId: 'ep1',
        required: false,
        expectedFiles: ['gameinfo.txt'],
        description: 'Half-Life 2 Episode One'
      },
      {
        id: 'hl2_ep2',
        name: 'Episode Two',
        folderName: 'ep2',
        targetPath: '/sdcard/SourceVRPort/common/ep2/',
        campaignId: 'ep2',
        required: false,
        expectedFiles: ['gameinfo.txt'],
        description: 'Half-Life 2 Episode Two'
      },
      {
        id: 'hl2_portal',
        name: 'Portal',
        folderName: 'portal',
        targetPath: '/sdcard/SourceVRPort/common/portal/',
        campaignId: 'portal',
        required: false,
        expectedFiles: ['gameinfo.txt'],
        description: 'Portal 1'
      }
    ]
  },
  halocequest: {
    slug: 'halocequest',
    packageName: 'com.halo.decomp.vr',
    altPackages: ['com.halo.decomp', 'com.haloce.questvr', 'com.haloce.vr', 'com.halo.decomp.quest'],
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: ['maps/ui.map', 'maps/bloodgulch.map'],
    fileGuidance: 'The Quest build plays /sdcard/Documents/HaloCE when maps/ui.map is there (LauncherActivity.baseRoot). Otherwise it uses Android/data/com.halo.decomp.vr/files, including maps copied by the in-app ISO/XISO import. Ready means ui.map and bloodgulch.map are both present, or an .iso/.xiso is in the maps folder. A single unrelated .map does not count. The Steam MCC / Anniversary PC version does not work.',
    sourceStoreName: 'Other',
    targetPath: '/sdcard/Documents/HaloCE/',
    altPaths: ['/sdcard/Android/data/com.halo.decomp.vr/files/', '/sdcard/HaloCEQuest/'],
    folders: [
      {
        id: 'halo_maps',
        name: 'Halo CE Maps & Data',
        folderName: 'maps',
        targetPath: '/sdcard/Documents/HaloCE/maps/',
        altPaths: [
          '/sdcard/Android/data/com.halo.decomp.vr/files/maps/',
          '/sdcard/HaloCEQuest/maps/'
        ],
        required: true,
        expectedFiles: ['ui.map', 'bloodgulch.map'],
        fileExtensionPattern: '\\.(iso|xiso)$',
        acceptance: 'expected-or-extension',
        description: 'ui.map and bloodgulch.map, or an Xbox ISO/XISO in the maps folder'
      }
    ]
  },
  qualyx: {
    slug: 'qualyx',
    packageName: 'org.hlvr.quest',
    altPackages: ['com.community.qualyx'],
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: ['hlvr/pak01_dir.vpk', 'core/pak01_dir.vpk'],
    fileGuidance: 'Requires original Half-Life: Alyx files from Steam. Copy the "hlvr" and "core" folders from "Half-Life Alyx/game/" into "/sdcard/Qualyx/game/" on your headset.',
    sourceStoreName: 'Steam',
    targetPath: '/sdcard/Qualyx/game/',
    folders: [
      {
        id: 'hlvr',
        name: 'Half-Life: Alyx Content (hlvr)',
        folderName: 'hlvr',
        targetPath: '/sdcard/Qualyx/game/hlvr/',
        required: true,
        expectedFiles: ['pak01_dir.vpk'],
        description: 'Primary game VPK archives from Steam (Half-Life Alyx/game/hlvr/)'
      },
      {
        id: 'core',
        name: 'Source 2 Core (core)',
        folderName: 'core',
        targetPath: '/sdcard/Qualyx/game/core/',
        required: true,
        expectedFiles: ['pak01_dir.vpk'],
        description: 'Engine core assets from Steam (Half-Life Alyx/game/core/)'
      }
    ]
  },
  'goldeneye-vr': {
    slug: 'goldeneye-vr',
    packageName: 'com.gevr.port',
    altPackages: ['com.mrsco.goldeneyevr'],
    installType: 'apk_and_assets',
    workflowType: 'smart_converter',
    criticalFiles: ['ge.z64'],
    fileGuidance: 'Put the USA ROM in Download, then use Choose ROM file inside the app. The launcher copies it to Android/data/com.gevr.port/files/data and renames it to ge.z64 (any .z64/.n64/.v64 name in that folder also counts). A ROM that is only in Download is not imported yet. Do not create the app folder by hand before the first launch. If USB cannot list Android/data, confirm after you have imported the ROM.',
    sourceStoreName: 'Other',
    targetPath: '/sdcard/Android/data/com.gevr.port/files/data/',
    folders: [
      {
        id: 'ge_rom',
        name: 'GoldenEye 007 N64 ROM',
        folderName: 'data',
        targetPath: '/sdcard/Android/data/com.gevr.port/files/data/',
        required: true,
        expectedFiles: ['ge.z64'],
        fileExtensionPattern: '\\.(z64|n64|v64)$',
        acceptance: 'expected-or-extension',
        description: 'Imported USA ROM (ge.z64, or any .z64/.n64/.v64 already in the app data folder)'
      }
    ]
  },
  questcarnage: {
    slug: 'questcarnage',
    packageName: 'com.github.maranone.questcarnage',
    altPackages: ['com.maranone.carnage'],
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: ['DATA/GENERAL.TXT'],
    fileGuidance: 'Copy the Carmageddon DATA folder (the one that contains GENERAL.TXT) into Android/data/com.github.maranone.questcarnage/files. Legacy shared storage /sdcard/questcarnage/DATA is also valid. OPTIONS.TXT alone does not count.',
    sourceStoreName: 'Steam',
    targetPath: '/sdcard/Android/data/com.github.maranone.questcarnage/files/',
    altPaths: ['/sdcard/questcarnage/'],
    folders: [
      {
        id: 'carnage_data',
        name: 'Carmageddon DATA',
        folderName: 'DATA',
        targetPath: '/sdcard/Android/data/com.github.maranone.questcarnage/files/DATA/',
        altPaths: ['/sdcard/questcarnage/DATA/'],
        required: true,
        expectedFiles: ['GENERAL.TXT'],
        description: 'DATA/GENERAL.TXT in the app files directory or legacy /sdcard/questcarnage/DATA'
      }
    ]
  },
  'gran-turismo-2-vr': {
    slug: 'gran-turismo-2-vr',
    packageName: 'io.github.gt2pc.quest',
    altPackages: ['com.stakelogic.gt2vr'],
    installType: 'direct_apk',
    workflowType: 'emulator_roms',
    criticalFiles: [],
    fileGuidance: 'The Quest installer (INSTALL-QUEST) extracts your BIN/CUE discs into Android/data/io.github.gt2pc.quest/files. A loose disc image in /sdcard/GT2VR is not the data the port loads. Release builds are not debuggable, so USB usually cannot list that private folder. Confirm after the installer has finished instead of treating a stray file as ready.',
    sourceStoreName: 'Other',
    targetPath: '/sdcard/Android/data/io.github.gt2pc.quest/files/',
    romExtensions: ['.bin', '.cue', '.iso', '.chd', '.pbp'],
    romDirectories: ['/sdcard/Android/data/io.github.gt2pc.quest/files/'],
    folders: [
      {
        id: 'gt2_data',
        name: 'Gran Turismo 2 Extracted Data',
        folderName: 'files',
        targetPath: '/sdcard/Android/data/io.github.gt2pc.quest/files/',
        required: true,
        acceptance: 'confirm',
        description: 'Installer-extracted disc data. USB cannot prove this folder on a release APK.'
      }
    ]
  },
  'gothic2-vr': {
    slug: 'gothic2-vr',
    packageName: 'com.gothic2vr.quest',
    altPackages: ['com.stakelogic.gothic2vr', 'org.opengothic.quest'],
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: ['Data/Anims.vdf', '_work/Data/Scripts/_compiled/GOTHIC.DAT'],
    fileGuidance: 'INSTALL.bat stages the private game ZIP in /sdcard/Download/Gothic2VR/ for the in-headset import. After import, the game is /sdcard/Android/data/com.gothic2vr.quest/files/Gothic2/ with Data/*.vdf and _work/Data/Scripts/_compiled/GOTHIC.DAT. If USB cannot list Android/data, confirm after import.',
    sourceStoreName: 'Steam',
    targetPath: '/sdcard/Android/data/com.gothic2vr.quest/files/Gothic2/',
    folders: [
      {
        id: 'gothic2_data',
        name: 'Gothic II Data archives',
        folderName: 'Data',
        targetPath: '/sdcard/Android/data/com.gothic2vr.quest/files/Gothic2/Data/',
        required: true,
        fileExtensionPattern: '\\.vdf$',
        description: 'Data/*.vdf (Anims.vdf and the rest of the Night of the Raven set)'
      },
      {
        id: 'gothic2_scripts',
        name: 'Compiled scripts',
        folderName: '_compiled',
        targetPath: '/sdcard/Android/data/com.gothic2vr.quest/files/Gothic2/_work/Data/Scripts/_compiled/',
        required: true,
        expectedFiles: ['GOTHIC.DAT'],
        description: '_work/Data/Scripts/_compiled/GOTHIC.DAT'
      }
    ]
  },
  'harry-potter-vr': {
    slug: 'harry-potter-vr',
    packageName: 'io.github.hpvr.quest',
    altPackages: ['com.stakelogic.harrypottervr', 'com.hpvr.quest'],
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: ['system/HPBase.u', 'system/HarryPotter.u', 'Maps/Lev_Tut1.unr'],
    fileGuidance: "The imported game lives in /sdcard/Android/data/io.github.hpvr.quest/files/HP/ (system/HPBase.u, system/HarryPotter.u, Maps/Lev_Tut1.unr). Launch once so Android creates the app files folder. If USB cannot list Android/data, confirm after the installer finishes.",
    sourceStoreName: 'Other',
    targetPath: '/sdcard/Android/data/io.github.hpvr.quest/files/HP/',
    folders: [
      {
        id: 'hp_system',
        name: 'System packages',
        folderName: 'system',
        targetPath: '/sdcard/Android/data/io.github.hpvr.quest/files/HP/system/',
        required: true,
        expectedFiles: ['HPBase.u', 'HarryPotter.u'],
        description: 'system/HPBase.u and system/HarryPotter.u'
      },
      {
        id: 'hp_maps',
        name: 'Introduction map',
        folderName: 'Maps',
        targetPath: '/sdcard/Android/data/io.github.hpvr.quest/files/HP/Maps/',
        required: true,
        expectedFiles: ['Lev_Tut1.unr'],
        description: 'Maps/Lev_Tut1.unr'
      }
    ]
  },
  'road-rash-jailbreak-vr': {
    slug: 'road-rash-jailbreak-vr',
    packageName: 'com.rrjb.vr',
    altPackages: ['com.stakelogic.roadrashvr', 'com.roadrashvr.quest'],
    installType: 'direct_apk',
    workflowType: 'emulator_roms',
    criticalFiles: [],
    fileGuidance: 'The installer copies your disc to /sdcard/Android/data/com.rrjb.vr/files/disc.bin. The game also opens the first .bin or .img in that folder. A .iso does not count — it drops the XA sectors the game streams. If USB cannot list Android/data, confirm after the installer finishes.',
    sourceStoreName: 'Other',
    targetPath: '/sdcard/Android/data/com.rrjb.vr/files/',
    romExtensions: ['.bin', '.img'],
    romDirectories: ['/sdcard/Android/data/com.rrjb.vr/files/'],
    folders: [
      {
        id: 'rr_roms',
        name: 'Road Rash Jailbreak disc',
        folderName: 'files',
        targetPath: '/sdcard/Android/data/com.rrjb.vr/files/',
        required: true,
        expectedFiles: ['disc.bin'],
        fileExtensionPattern: '\\.(bin|img)$',
        acceptance: 'expected-or-extension',
        description: 'disc.bin, or the first .bin/.img. .iso is not a valid disc image for this port.'
      }
    ]
  },
  'perfect-dark-vr': {
    slug: 'perfect-dark-vr',
    packageName: 'com.perfectdark.port',
    altPackages: ['com.alexletux.perfectdarkvr'],
    installType: 'apk_and_assets',
    workflowType: 'smart_converter',
    criticalFiles: ['pd.ntsc-final.z64'],
    fileGuidance: 'Select ROM inside the app (it starts in Download) or copy the file directly. The launcher only starts when Android/data/com.perfectdark.port/files/data/pd.ntsc-final.z64 exists. A differently named ROM, including pd.z64, does not count. If USB cannot list Android/data, confirm after Select ROM has finished.',
    sourceStoreName: 'Other',
    targetPath: '/sdcard/Android/data/com.perfectdark.port/files/data/',
    folders: [
      {
        id: 'pd_rom',
        name: 'Perfect Dark N64 ROM',
        folderName: 'data',
        targetPath: '/sdcard/Android/data/com.perfectdark.port/files/data/',
        required: true,
        expectedFiles: ['pd.ntsc-final.z64'],
        description: 'NTSC ROM copied by the launcher as pd.ntsc-final.z64'
      }
    ]
  },
  'avp-vr': {
    slug: 'avp-vr',
    packageName: 'com.bassquake.quest.avpvr',
    altPackages: ['com.bassquake.avpvr'],
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: ['avp_huds/alien.rif', 'avp_rifs/temple.rif', 'fastfile/ffinfo.txt'],
    fileGuidance: 'Launch the APK once, then copy the Gold edition files into /sdcard/Android/data/com.bassquake.quest.avpvr/files/. A real install has avp_huds/alien.rif, avp_rifs/temple.rif, and fastfile/ffinfo.txt. gamedata.ff is not part of that install. If USB cannot list Android/data, confirm after you have copied the files.',
    sourceStoreName: 'Steam',
    targetPath: '/sdcard/Android/data/com.bassquake.quest.avpvr/files/',
    folders: [
      {
        id: 'avp_huds',
        name: 'HUD models',
        folderName: 'avp_huds',
        targetPath: '/sdcard/Android/data/com.bassquake.quest.avpvr/files/avp_huds/',
        required: true,
        expectedFiles: ['alien.rif'],
        description: 'avp_huds/alien.rif from the Gold edition file list'
      },
      {
        id: 'avp_rifs',
        name: 'Level RIFs',
        folderName: 'avp_rifs',
        targetPath: '/sdcard/Android/data/com.bassquake.quest.avpvr/files/avp_rifs/',
        required: true,
        expectedFiles: ['temple.rif'],
        description: 'avp_rifs/temple.rif from the Gold edition file list'
      },
      {
        id: 'avp_fastfile',
        name: 'Fastfile index',
        folderName: 'fastfile',
        targetPath: '/sdcard/Android/data/com.bassquake.quest.avpvr/files/fastfile/',
        required: true,
        expectedFiles: ['ffinfo.txt'],
        description: 'fastfile/ffinfo.txt. The engine locates the game directory with this file, not gamedata.ff.'
      }
    ]
  },
  'iron-lung-vr': {
    slug: 'iron-lung-vr',
    packageName: 'com.JackRandolph.IronLungVR',
    altPackages: ['com.jackaapacka.ironlungvr'],
    installType: 'direct_apk',
    workflowType: 'direct',
    criticalFiles: [],
    fileGuidance: 'Direct sideload! Standalone recreation ready to play upon install.',
    sourceStoreName: 'Other'
  },
  'ut99-vr-quest': {
    slug: 'ut99-vr-quest',
    packageName: 'com.ghwstvr.ut99quest',
    altPackages: ['com.ghwst.ut99quest'],
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: ['System/Core.u', 'System/Engine.u', 'System/Botpack.u'],
    fileGuidance: 'Copy your System, Maps, Textures, Sounds, and Music folders from your legal UT99 PC copy into /sdcard/Android/data/com.ghwstvr.ut99quest/files/UT99/ (or /sdcard/UT99Quest/).',
    sourceStoreName: 'Other',
    targetPath: '/sdcard/Android/data/com.ghwstvr.ut99quest/files/UT99/',
    altPaths: ['/sdcard/UT99Quest/'],
    folders: [
      {
        id: 'ut99_system',
        name: 'System Scripts & Engine',
        folderName: 'System',
        targetPath: '/sdcard/Android/data/com.ghwstvr.ut99quest/files/UT99/System/',
        altPaths: ['/sdcard/UT99Quest/System/'],
        required: true,
        expectedFiles: ['Core.u', 'Engine.u', 'Botpack.u'],
        description: 'Core game scripts and binary configs'
      },
      {
        id: 'ut99_maps',
        name: 'Tournament Maps',
        folderName: 'Maps',
        targetPath: '/sdcard/Android/data/com.ghwstvr.ut99quest/files/UT99/Maps/',
        altPaths: ['/sdcard/UT99Quest/Maps/'],
        required: true,
        fileExtensionPattern: '\\.unr$',
        description: 'Classic DM, CTF, DOM, and AS map files'
      },
      {
        id: 'ut99_textures',
        name: 'Textures',
        folderName: 'Textures',
        targetPath: '/sdcard/Android/data/com.ghwstvr.ut99quest/files/UT99/Textures/',
        altPaths: ['/sdcard/UT99Quest/Textures/'],
        required: true,
        fileExtensionPattern: '\\.utx$',
        description: 'Texture packages'
      },
      {
        id: 'ut99_sounds',
        name: 'Audio & SFX',
        folderName: 'Sounds',
        targetPath: '/sdcard/Android/data/com.ghwstvr.ut99quest/files/UT99/Sounds/',
        altPaths: ['/sdcard/UT99Quest/Sounds/'],
        required: true,
        fileExtensionPattern: '\\.uax$',
        description: 'Sound effects and announcer voices'
      },
      {
        id: 'ut99_music',
        name: 'Music Tracker Files',
        folderName: 'Music',
        targetPath: '/sdcard/Android/data/com.ghwstvr.ut99quest/files/UT99/Music/',
        altPaths: ['/sdcard/UT99Quest/Music/'],
        required: false,
        fileExtensionPattern: '\\.umx$',
        description: 'Original soundtrack files'
      }
    ]
  },
  'nolf-vr': {
    slug: 'nolf-vr',
    packageName: 'net.relith.nolf',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: ['NOLF.REZ', 'NOLF2.REZ', 'nolfu003.rez', 'nolfu003cres.rez'],
    fileGuidance: 'Copy NOLF.REZ, NOLF2.REZ, nolfu003.rez, and nolfu003cres.rez from your PC copy into /sdcard/nolf/. Do not nest them in another folder.',
    sourceStoreName: 'GOG',
    targetPath: '/sdcard/nolf/',
    altPaths: ['/sdcard/Android/data/net.relith.nolf/files/nolf/'],
    folders: [
      {
        id: 'nolf_rez',
        name: 'NOLF Game Archives',
        folderName: 'nolf',
        targetPath: '/sdcard/nolf/',
        altPaths: ['/sdcard/Android/data/net.relith.nolf/files/nolf/'],
        campaignId: 'nolf_base',
        required: true,
        expectedFiles: ['NOLF.REZ', 'NOLF2.REZ', 'nolfu003.rez', 'nolfu003cres.rez'],
        description: 'Original No One Lives Forever .REZ archives (engine reads them directly)'
      },
      {
        id: 'nolf_goty',
        name: 'Rest and Relaxation',
        folderName: 'nolf',
        targetPath: '/sdcard/nolf/',
        altPaths: ['/sdcard/Android/data/net.relith.nolf/files/nolf/'],
        campaignId: 'nolf_goty',
        required: false,
        expectedFiles: ['NOLFGOTY.REZ'],
        description: 'Optional GOTY bonus chapter'
      }
    ]
  },
  // Manifest package ids from the catalog APK (or the APK inside its zip), read
  // 2026-10-15. Without an entry the Quest app never calls isInstalled, so the
  // game stays out of Library. Each id belongs to one port.
  'age-of-joy': {
    slug: 'age-of-joy',
    packageName: 'com.curif.AgeOfJoy',
    installType: 'apk_and_assets',
    criticalFiles: []
  },
  'animal-crossing-vr': {
    slug: 'animal-crossing-vr',
    packageName: 'com.liquidazir.animalcrossingquest',
    installType: 'apk_and_assets',
    criticalFiles: []
  },
  'arx-libertatis-vr': {
    slug: 'arx-libertatis-vr',
    packageName: 'org.arxlibertatis.vr',
    installType: 'apk_and_assets',
    criticalFiles: []
  },
  'bomberman-hero-vr': {
    slug: 'bomberman-hero-vr',
    packageName: 'com.bmhero.recompiled',
    installType: 'apk_and_assets',
    criticalFiles: []
  },
  'nfl-blitz-2000-vr': {
    slug: 'nfl-blitz-2000-vr',
    packageName: 'com.blitz2000.recompiled',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'NFL Blitz 2000 (USA, Rev 1) ROM, any folder. The start window asks you to pick it and remembers it. /sdcard/Download/ is a good place to put it.'
  },
  'ratchet-and-clank-vr': {
    slug: 'ratchet-and-clank-vr',
    packageName: 'dev.ratchetquest.vr',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Your own Ratchet & Clank .iso: PAL SCES-50916 v2.00 (best supported) or NTSC-U SCUS-97199 v1.00. Put it in /sdcard/Download/ and choose it in the launcher. The first set-up takes up to half an hour and about 6 GB.'
  },
  'forsaken-vr': {
    slug: 'forsaken-vr',
    packageName: 'com.bilko.forsakenvr',
    installType: 'direct_apk',
    workflowType: 'direct',
    criticalFiles: [],
    fileGuidance: 'The release APK has the Forsaken game data built in (about 752 MB). Install it and launch. No game-file copy step.',
    sourceStoreName: 'Other'
  },
  'crazy-taxi-vr': {
    slug: 'crazy-taxi-vr',
    packageName: 'com.baywilly.crazytaxivr',
    installType: 'apk_and_assets',
    criticalFiles: [],
    fileGuidance: 'Owner-confirmed package id from the patched APK on a Quest (version name CrazyTaxiVR-42). The GitHub release is an XDelta patch, not an APK, so one-click install stays off. A connected headset still reports this package as installed in Library and on the card.'
  },
  'crisis-zone-vr': {
    slug: 'crisis-zone-vr',
    packageName: 'org.crisiszone.vr',
    installType: 'direct_apk',
    workflowType: 'direct',
    criticalFiles: []
  },
  'ctr-turbocharged-vr': {
    slug: 'ctr-turbocharged-vr',
    packageName: 'com.bilko.ctrvr',
    installType: 'apk_and_assets',
    criticalFiles: []
  },
  'daytona-usa-vr': {
    slug: 'daytona-usa-vr',
    packageName: 'io.port0r.daytona',
    installType: 'apk_and_assets',
    criticalFiles: [],
    fileGuidance: 'MAME 0.289 sets daytona.zip and model1io.zip. The Port0r README says Download is the usual folder; the app also searches the rest of storage.',
    targetPath: '/sdcard/Download/',
    folders: [
      {
        id: 'daytona_rom',
        name: 'Daytona USA ROM set',
        folderName: 'Download',
        targetPath: '/sdcard/Download/',
        required: true,
        acceptance: 'expected',
        expectedFiles: ['daytona.zip', 'model1io.zip'],
        description: 'daytona.zip and model1io.zip (MAME 0.289). Leave them zipped.'
      }
    ]
  },
  'descent-1-2-vr': {
    slug: 'descent-1-2-vr',
    packageName: 'net.gameordie.descentvr',
    installType: 'apk_and_assets',
    criticalFiles: []
  },
  'descent-3-vr': {
    slug: 'descent-3-vr',
    packageName: 'com.descentdevelopers.descent3',
    installType: 'apk_and_assets',
    criticalFiles: []
  },
  'dirt-dash-vr': {
    slug: 'dirt-dash-vr',
    packageName: 'io.port0r.dirtdash',
    installType: 'apk_and_assets',
    criticalFiles: [],
    fileGuidance: 'MAME 0.289 sets dirtdash.zip and namcoc71.zip. The Port0r README says Download is the usual folder.',
    targetPath: '/sdcard/Download/',
    folders: [
      {
        id: 'dirtdash_rom',
        name: 'Dirt Dash ROM set',
        folderName: 'Download',
        targetPath: '/sdcard/Download/',
        required: true,
        acceptance: 'expected',
        expectedFiles: ['dirtdash.zip', 'namcoc71.zip'],
        description: 'dirtdash.zip and namcoc71.zip (MAME 0.289). Leave them zipped.'
      }
    ]
  },
  dolphinxr: {
    slug: 'dolphinxr',
    packageName: 'org.dolphinemu.dolphinemu.quest.debug',
    installType: 'apk_and_assets',
    criticalFiles: []
  },
  'f-zero-x-vr': {
    slug: 'f-zero-x-vr',
    packageName: 'com.fzerox.vr',
    installType: 'apk_and_assets',
    criticalFiles: []
  },
  'generals-zero-hour-xr': {
    slug: 'generals-zero-hour-xr',
    packageName: 'com.generalsx.zerohour.xr',
    installType: 'apk_and_assets',
    criticalFiles: []
  },
  'homeworld-unbound': {
    slug: 'homeworld-unbound',
    packageName: 'org.homeworldunbound.game',
    installType: 'apk_and_assets',
    criticalFiles: [],
    fileGuidance: 'Full-campaign data goes in /sdcard/Android/data/org.homeworldunbound.game/files. The demo assets already ship inside the APK.',
    targetPath: '/sdcard/Android/data/org.homeworldunbound.game/files/',
    folders: [
      {
        id: 'homeworld_files',
        name: 'Homeworld data',
        folderName: 'files',
        targetPath: '/sdcard/Android/data/org.homeworldunbound.game/files/',
        required: true,
        acceptance: 'any-file',
        description: 'Your own Homeworld data files. The next launch switches off the bundled demo.'
      }
    ]
  },
  'hotd-vr': {
    slug: 'hotd-vr',
    packageName: 'io.port0r.houseofthedead',
    installType: 'apk_and_assets',
    criticalFiles: ['hotd.zip'],
    fileGuidance: 'MAME 0.289 set hotd.zip. The app searches storage, including /sdcard/Download/.',
    targetPath: '/sdcard/Download/',
    folders: [
      {
        id: 'hotd_rom',
        name: 'House of the Dead ROM set',
        folderName: 'Download',
        targetPath: '/sdcard/Download/',
        required: true,
        expectedFiles: ['hotd.zip'],
        description: 'MAME 0.289 set hotd.zip. The app searches storage.'
      }
    ]
  },
  '18-wheeler-vr': {
    slug: '18-wheeler-vr',
    packageName: 'com.flycast.emulator.wheeler18',
    installType: 'apk_and_assets',
    workflowType: 'emulator_roms',
    criticalFiles: [],
    fileGuidance: 'Put your own USA 18 Wheeler: American Pro Trucker disc (MK-51064) in /sdcard/Download/, as a .gdi with all its track files or a .chd. The setup screen finds it there.',
    targetPath: '/sdcard/Download/',
    folders: [
      {
        id: 'wheeler_disc',
        name: '18 Wheeler disc image',
        folderName: 'Download',
        targetPath: '/sdcard/Download/',
        required: true,
        acceptance: 'confirm',
        description: 'Your own USA disc (MK-51064): .gdi with its track files, or .chd'
      }
    ]
  },
  'hotd2-vr': {
    slug: 'hotd2-vr',
    packageName: 'com.flycast.emulator.vr',
    installType: 'apk_and_assets',
    criticalFiles: [],
    fileGuidance: 'Flycast fork. The catalog guide already tells the player to put their own Dreamcast dump in Download and let the game find it. This entry only records the APK package id.'
  },
  'magic-carpet-vr': {
    slug: 'magic-carpet-vr',
    packageName: 'technology.master.mc.vr',
    installType: 'apk_and_assets',
    criticalFiles: []
  },
  'majoras-mask-vr': {
    slug: 'majoras-mask-vr',
    packageName: 'com.fulldivegames.majorasmaskvr',
    installType: 'apk_and_assets',
    criticalFiles: [],
    fileGuidance: 'Put the Majora\'s Mask ROM in /sdcard/Download/ and pick it in the app. Mods and texture packs go in /sdcard/MMVR/.',
    targetPath: '/sdcard/Download/',
    folders: [
      {
        id: 'mm_rom',
        name: 'Majora\'s Mask ROM',
        folderName: 'Download',
        targetPath: '/sdcard/Download/',
        required: true,
        fileExtensionPattern: '\\.(z64|n64|v64)$',
        description: 'USA .z64, .n64, or .v64. The app\'s file picker imports it. Mods live in /sdcard/MMVR/.'
      }
    ]
  },
  'mario-party-4-partyboard': {
    slug: 'mario-party-4-partyboard',
    packageName: 'com.mariopartyrd.partyboard',
    installType: 'apk_and_assets',
    criticalFiles: []
  },
  'max-payne-vr': {
    slug: 'max-payne-vr',
    packageName: 'com.MPQ.HaveliSkywalker',
    installType: 'apk_and_assets',
    criticalFiles: []
  },
  'mega-man-64-vr': {
    slug: 'mega-man-64-vr',
    packageName: 'com.megaman64recomp.vr',
    installType: 'apk_and_assets',
    criticalFiles: []
  },
  'metal-gear-solid-vr': {
    slug: 'metal-gear-solid-vr',
    packageName: 'org.baywilly.mgsvr',
    installType: 'apk_and_assets',
    criticalFiles: [],
    fileGuidance: 'Copy .bin and .cue from both discs into /sdcard/languages/<Language>/. English is the USA set. Spanish, French, German, Italian, and Japanese are the other folders. Do not copy the zip. The README says the first launch creates languages/.',
    targetPath: '/sdcard/languages/English/',
    folders: MGS_DISC_LANGUAGES.map(mgsLanguageFolder)
  },
  'nfsu-vr': {
    slug: 'nfsu-vr',
    packageName: 'org.nfsu1.quest',
    installType: 'apk_and_assets',
    criticalFiles: [],
    fileGuidance: 'Put your disc image in /sdcard/Download/. Any file name is fine (.iso, .xiso, .zip, or .7z). The app imports it.',
    targetPath: '/sdcard/Download/',
    folders: [
      {
        id: 'nfsu_disc',
        name: 'Need for Speed Underground disc image',
        folderName: 'Download',
        targetPath: '/sdcard/Download/',
        required: true,
        fileExtensionPattern: '\\.(iso|xiso|zip|7z)$',
        description: 'Disc image of any name (.iso, .xiso, .zip, or .7z). The app imports it.'
      }
    ]
  },
  'nfsu2-vr': {
    slug: 'nfsu2-vr',
    packageName: 'org.nfsu2.quest',
    installType: 'apk_and_assets',
    criticalFiles: [],
    fileGuidance: 'Put your disc image in /sdcard/Download/. Any file name is fine (.iso, .xiso, .zip, or .7z). The app imports it.',
    targetPath: '/sdcard/Download/',
    folders: [
      {
        id: 'nfsu2_disc',
        name: 'Need for Speed Underground 2 disc image',
        folderName: 'Download',
        targetPath: '/sdcard/Download/',
        required: true,
        fileExtensionPattern: '\\.(iso|xiso|zip|7z)$',
        description: 'Disc image of any name (.iso, .xiso, .zip, or .7z). The app imports it.'
      }
    ]
  },
  'ocarina-of-time-vr': {
    slug: 'ocarina-of-time-vr',
    packageName: 'org.oot.vr',
    installType: 'apk_and_assets',
    criticalFiles: []
  },
  'opencmr2-vr': {
    slug: 'opencmr2-vr',
    packageName: 'org.opencmr2.vr',
    installType: 'apk_and_assets',
    criticalFiles: [],
    fileGuidance: 'Zip the installed PC game and put that zip in /sdcard/Download/. The app imports it. Do not copy into Android/data.',
    targetPath: '/sdcard/Download/',
    folders: [
      {
        id: 'cmr2_zip',
        name: 'Colin McRae Rally 2.0 zip',
        folderName: 'Download',
        targetPath: '/sdcard/Download/',
        required: true,
        fileExtensionPattern: '\\.zip$',
        description: 'A zip of the installed PC game (Game, FrontEnd, Sounds). The app imports it from Download.'
      }
    ]
  },
  'openmw-vr': {
    slug: 'openmw-vr',
    packageName: 'org.openmw.vr',
    installType: 'apk_and_assets',
    criticalFiles: [],
    fileGuidance: 'Copy the Morrowind folder (it must contain Data Files) to /sdcard/Morrowind/. The README also accepts the app-scoped data/ folder.',
    targetPath: '/sdcard/Morrowind/',
    folders: [
      {
        id: 'morrowind_data',
        name: 'Morrowind Data Files',
        folderName: 'Morrowind',
        targetPath: '/sdcard/Morrowind/',
        required: true,
        acceptance: 'expected',
        expectedFiles: ['Data Files'],
        description: 'The Morrowind folder with Data Files inside. Grant storage permission when the app asks.'
      }
    ]
  },
  'openxwa-vr': {
    slug: 'openxwa-vr',
    packageName: 'org.openxwa.quest',
    installType: 'pc_builder_required',
    criticalFiles: ['openxwa-import.zip'],
    fileGuidance: 'The Windows launcher normally builds openxwa-import.zip (RESDATA.TXT at the zip root). The headset reads it from /sdcard/Android/obb/org.openxwa.quest/.',
    targetPath: '/sdcard/Android/obb/org.openxwa.quest/',
    folders: [
      {
        id: 'openxwa_import',
        name: 'OpenXWA import zip',
        folderName: 'org.openxwa.quest',
        targetPath: '/sdcard/Android/obb/org.openxwa.quest/',
        required: true,
        expectedFiles: ['openxwa-import.zip'],
        description: 'openxwa-import.zip with RESDATA.TXT at the zip root. The Windows launcher normally builds it.'
      }
    ]
  },
  quake3quest: {
    slug: 'quake3quest',
    packageName: 'com.drbeef.ioq3quest',
    altPackages: ['com.drbeef.ioquake3quest'],
    installType: 'apk_and_assets',
    criticalFiles: []
  },
  'rave-racer-vr': {
    slug: 'rave-racer-vr',
    packageName: 'com.virtuavrport.raveracervr',
    installType: 'apk_and_assets',
    criticalFiles: ['raverace.zip', 'raveracw.zip', 'namcoc74.zip', 'c71.bin'],
    fileGuidance: 'Copy raverace.zip or raveracw.zip, plus namcoc74.zip and c71.bin, into /sdcard/Android/data/com.virtuavrport.raveracervr/files/. Either ROM zip is enough.',
    targetPath: '/sdcard/Android/data/com.virtuavrport.raveracervr/files/',
    folders: [
      {
        id: 'rave_rom',
        name: 'Rave Racer ROM',
        folderName: 'files',
        targetPath: '/sdcard/Android/data/com.virtuavrport.raveracervr/files/',
        required: true,
        expectedFiles: ['raverace.zip'],
        fileExtensionPattern: 'raveracw\\.zip$',
        acceptance: 'expected-or-extension',
        description: 'raverace.zip or raveracw.zip'
      },
      {
        id: 'rave_bios',
        name: 'Namco System 22 files',
        folderName: 'files',
        targetPath: '/sdcard/Android/data/com.virtuavrport.raveracervr/files/',
        required: true,
        expectedFiles: ['namcoc74.zip', 'c71.bin'],
        description: 'namcoc74.zip and c71.bin next to the ROM zip'
      }
    ]
  },
  'red-dead-redemption-vr': {
    slug: 'red-dead-redemption-vr',
    packageName: 'com.rockstargames.rdr',
    installType: 'apk_and_assets',
    criticalFiles: []
  },
  'sega-rally-vr': {
    slug: 'sega-rally-vr',
    packageName: 'io.port0r.segarally',
    installType: 'apk_and_assets',
    criticalFiles: [],
    fileGuidance: 'MAME 0.289 set srallyc.zip in /sdcard/Download/. Add segabill.zip only when the set does not already include the billboard ROM. Leave them zipped.',
    targetPath: '/sdcard/Download/',
    folders: [
      {
        id: 'srally_rom',
        name: 'Sega Rally ROM set',
        folderName: 'Download',
        targetPath: '/sdcard/Download/',
        required: true,
        acceptance: 'expected',
        expectedFiles: ['srallyc.zip'],
        description: 'srallyc.zip (MAME 0.289). segabill.zip only if your set asks for it.'
      }
    ]
  },
  'sclerosis-vr': {
    slug: 'sclerosis-vr',
    packageName: 'com.CreaTeam.Sclerosis',
    installType: 'apk_and_assets',
    criticalFiles: [],
    fileGuidance: 'Owner-confirmed package id. The catalog guide already says to copy the original Amnesia files to /sdcard/. This entry only records the APK package id.'
  },
  'sm64-coop-dx-vr': {
    slug: 'sm64-coop-dx-vr',
    packageName: 'com.fulldivegames.sm64coopdxvr',
    installType: 'apk_and_assets',
    criticalFiles: [],
    fileGuidance: 'Put the US .z64 in /sdcard/Download/ and pick it on first launch. The app copies it into private storage. Mods go in /sdcard/SM64VR/mods/.',
    targetPath: '/sdcard/Download/',
    folders: [
      {
        id: 'sm64_rom',
        name: 'Super Mario 64 US ROM',
        folderName: 'Download',
        targetPath: '/sdcard/Download/',
        required: true,
        fileExtensionPattern: '\\.z64$',
        description: 'Unmodified US .z64. The in-app picker imports it. Mods go in /sdcard/SM64VR/mods/.'
      }
    ]
  },
  'smash-remix-vr': {
    slug: 'smash-remix-vr',
    packageName: 'com.ssb64.recompiled',
    installType: 'apk_and_assets',
    criticalFiles: []
  },
  'starfox-enhanced-vr': {
    slug: 'starfox-enhanced-vr',
    packageName: 'com.starfox.enhanced.quest',
    installType: 'apk_and_assets',
    criticalFiles: []
  },
  'jak-and-daxter-vr': {
    slug: 'jak-and-daxter-vr',
    packageName: 'dev.jakquest.vr',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: []
  },
  'ridge-racer-v-vr': {
    slug: 'ridge-racer-v-vr',
    packageName: 'com.bilko.rr5vr',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: []
  },
  'silent-hill-3-vr': {
    slug: 'silent-hill-3-vr',
    packageName: 'dev.sh3quest.vr',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: []
  },
  'starship-vr': {
    slug: 'starship-vr',
    packageName: 'com.starship.vr',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: ['sf64.o2r'],
    fileGuidance: 'Make sf64.o2r from your Star Fox 64 ROM (US 1.0 or 1.1) with Starship on a PC. Launch Starship-VR once so Android creates its folder, do not create Android/data/com.starship.vr/files yourself, then copy sf64.o2r into it. If USB cannot list Android/data, confirm after copying.',
    sourceStoreName: 'Other',
    targetPath: '/sdcard/Android/data/com.starship.vr/files/',
    folders: [
      {
        id: 'starship_o2r',
        name: 'Star Fox 64 asset archive (sf64.o2r)',
        folderName: 'files',
        targetPath: '/sdcard/Android/data/com.starship.vr/files/',
        required: true,
        acceptance: 'confirm',
        expectedFiles: ['sf64.o2r'],
        description: 'sf64.o2r directly inside Android/data/com.starship.vr/files/.'
      }
    ]
  },
  'openmohaa-vr': {
    slug: 'openmohaa-vr',
    packageName: 'org.openmoh.openmohaa',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Copy every .pk3 from the main/ folder of your Medal of Honor: Allied Assault PC install into /sdcard/Android/data/org.openmoh.openmohaa/files/main/, plus the release\'s autoexec.cfg. If USB cannot list Android/data, confirm after copying.',
    sourceStoreName: 'Other',
    targetPath: '/sdcard/Android/data/org.openmoh.openmohaa/files/main/',
    folders: [
      {
        id: 'mohaa_main',
        name: 'Game archives (main/*.pk3)',
        folderName: 'main',
        targetPath: '/sdcard/Android/data/org.openmoh.openmohaa/files/main/',
        required: true,
        acceptance: 'confirm',
        fileExtensionPattern: '\\.pk3$',
        description: 'Every .pk3 from the game\'s main/ folder, plus autoexec.cfg from the release.'
      }
    ]
  },
  'pikmin-vr': {
    slug: 'pikmin-vr',
    packageName: 'org.projecthoneydew.quest',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Your own Pikmin (GameCube, USA Rev 1) disc image as a plain .iso or .gcm in /sdcard/Download/. The app imports it on first start; you can delete it afterwards. The APK is on projecthoneydew.com, not GitHub.',
    targetPath: '/sdcard/Download/',
    folders: [
      {
        id: 'pikmin_disc',
        name: 'Pikmin disc image',
        folderName: 'Download',
        targetPath: '/sdcard/Download/',
        fileExtensionPattern: '\\.(iso|gcm)$',
        description: 'Pikmin (USA Rev 1) .iso or .gcm in Download.'
      }
    ]
  },
  'pikmin-2-vr': {
    slug: 'pikmin-2-vr',
    packageName: 'org.projecthoneydew.honeydew2',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Your own Pikmin 2 (GameCube, USA GPVE01 or Europe GPVP01) disc image as a plain .iso or .gcm in /sdcard/Download/. The app imports it on first start. The APK is on projecthoneydew.com, not GitHub.',
    targetPath: '/sdcard/Download/',
    folders: [
      {
        id: 'pikmin2_disc',
        name: 'Pikmin 2 disc image',
        folderName: 'Download',
        targetPath: '/sdcard/Download/',
        fileExtensionPattern: '\\.(iso|gcm)$',
        description: 'Pikmin 2 (USA or Europe) .iso or .gcm in Download.'
      }
    ]
  },
  'outlaws-vr': {
    slug: 'outlaws-vr',
    packageName: 'com.outlawsvr.OutlawsUE',
    installType: 'pc_builder_required',
    workflowType: 'pc_assets',
    pcToolName: 'Install on Quest.bat',
    criticalFiles: [],
    fileGuidance: 'Unzip the release into your Outlaws Remastered folder (the one with olgeo.lab) on a Windows PC and run Install on Quest.bat with the headset on USB. It converts the cutscenes and music and installs everything.',
    sourceStoreName: 'Steam'
  },
  'star-wars-arcade-vr': {
    slug: 'star-wars-arcade-vr',
    packageName: 'com.cyberheater.starwars',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Start the app once so Android creates its folder, then copy your MAME starwars.zip, as it is, to /sdcard/Android/data/com.cyberheater.starwars/files/. If USB cannot list Android/data, confirm after copying.',
    sourceStoreName: 'Other',
    targetPath: '/sdcard/Android/data/com.cyberheater.starwars/files/',
    folders: [
      {
        id: 'swvr_roms',
        name: 'Star Wars ROM set (starwars.zip)',
        folderName: 'files',
        targetPath: '/sdcard/Android/data/com.cyberheater.starwars/files/',
        required: true,
        acceptance: 'confirm',
        expectedFiles: ['starwars.zip'],
        description: 'starwars.zip directly inside Android/data/com.cyberheater.starwars/files/.'
      }
    ]
  },
  'ultima-4-vr': {
    slug: 'ultima-4-vr',
    packageName: 'com.SwivelChairGames.ANKHVR',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: ['AVATAR.EXE'],
    fileGuidance: 'Copy the whole Ultima IV install folder (free on GOG) to /sdcard/Android/data/com.SwivelChairGames.ANKHVR/files/u4, so AVATAR.EXE is at files/u4/AVATAR.EXE. File names are case sensitive. If USB cannot list Android/data, confirm after copying.',
    sourceStoreName: 'GOG',
    targetPath: '/sdcard/Android/data/com.SwivelChairGames.ANKHVR/files/u4/',
    folders: [
      {
        id: 'u4_files',
        name: 'Ultima IV game folder',
        folderName: 'u4',
        targetPath: '/sdcard/Android/data/com.SwivelChairGames.ANKHVR/files/u4/',
        required: true,
        acceptance: 'confirm',
        expectedFiles: ['AVATAR.EXE'],
        description: 'The whole Ultima IV install folder, with AVATAR.EXE directly inside u4/.'
      }
    ]
  },
  'freespace2-vr': {
    slug: 'freespace2-vr',
    packageName: 'com.bilko.fs2vr',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Copy the nine .vp files (root_fs2.vp … warble_fs2.vp) and the data2 and data3 folders from your GOG or Steam FreeSpace 2 to /sdcard/FS2.',
    sourceStoreName: 'GOG',
    targetPath: '/sdcard/FS2/',
    folders: [
      {
        id: 'fs2_vp',
        name: 'Game archives (*.vp)',
        folderName: 'FS2',
        targetPath: '/sdcard/FS2/',
        required: true,
        acceptance: 'any-file',
        description: 'The nine .vp files and the data2 and data3 folders.'
      }
    ]
  },
  'wing-commander-vr': {
    slug: 'wing-commander-vr',
    packageName: 'com.bilko.wc1vr',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'From your GOG Wing Commander folder, copy WC.EXE, SM2.EXE and the GAMEDAT folder to /sdcard/WingCommander.',
    sourceStoreName: 'GOG',
    targetPath: '/sdcard/WingCommander/',
    folders: [
      {
        id: 'wc1_gamedat',
        name: 'Game data (GAMEDAT)',
        folderName: 'GAMEDAT',
        targetPath: '/sdcard/WingCommander/GAMEDAT/',
        required: true,
        acceptance: 'any-file',
        description: 'The GAMEDAT folder, with WC.EXE and SM2.EXE next to it.'
      }
    ]
  },
  'wing-commander-2-vr': {
    slug: 'wing-commander-2-vr',
    packageName: 'com.bilko.wc2vr',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Copy WC2.EXE and the GAMEDAT folder (the WING2 folder of the CD, or your installed game) to /sdcard/WingCommander2.',
    sourceStoreName: 'Other',
    targetPath: '/sdcard/WingCommander2/',
    folders: [
      {
        id: 'wc2_gamedat',
        name: 'Game data (GAMEDAT)',
        folderName: 'GAMEDAT',
        targetPath: '/sdcard/WingCommander2/GAMEDAT/',
        required: true,
        acceptance: 'any-file',
        description: 'The GAMEDAT folder, with WC2.EXE next to it.'
      }
    ]
  },
  'rvgl-vr': {
    slug: 'rvgl-vr',
    packageName: 'com.bilko.rvglvr',
    installType: 'direct_apk',
    workflowType: 'direct',
    criticalFiles: [],
    fileGuidance: 'Nothing to copy: on first launch the app downloads the free Re-Volt data (about 225 MB) to /sdcard/RVGL. Existing RVGL data in /sdcard/RVGL is reused.',
    sourceStoreName: 'Other'
  },
  're-code-veronica-x-vr': {
    slug: 're-code-veronica-x-vr',
    packageName: 'org.recvx.vr',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Your own Code: Veronica X PS2 disc image (.iso, NTSC-U SLUS-20184). Put it in /sdcard/Download/ (any folder works) and pick it in the launcher under Disc.',
    targetPath: '/sdcard/Download/',
    folders: [
      {
        id: 'recvx_iso',
        name: 'Code: Veronica X disc image',
        folderName: 'Download',
        targetPath: '/sdcard/Download/',
        fileExtensionPattern: '\\.iso$',
        description: 'The NTSC-U SLUS-20184 .iso in Download (or any folder you pick in the launcher).'
      }
    ]
  },
  'wipeout-pure-vr': {
    slug: 'wipeout-pure-vr',
    packageName: 'online.portroyale.wipeoutpurevr',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Start the app once so it creates its folder, then copy your own Wipeout Pure disc image (US Greatest Hits, UCUS-98612 v2.00, .iso) into /sdcard/Android/data/online.portroyale.wipeoutpurevr/files/import/. If USB cannot list Android/data, confirm the import in QuestPorts.',
    sourceStoreName: 'Other',
    targetPath: '/sdcard/Android/data/online.portroyale.wipeoutpurevr/files/import/',
    folders: [
      {
        id: 'wipeout_pure_import',
        name: 'Disc image (import/)',
        folderName: 'import',
        targetPath: '/sdcard/Android/data/online.portroyale.wipeoutpurevr/files/import/',
        required: true,
        acceptance: 'confirm',
        fileExtensionPattern: '\\.iso$',
        description: 'Your own Wipeout Pure US Greatest Hits (UCUS-98612 v2.00) disc image.'
      }
    ]
  },
  'wc-saga-vr': {
    slug: 'wc-saga-vr',
    packageName: 'com.bilko.wcsagavr',
    installType: 'direct_apk',
    workflowType: 'direct',
    criticalFiles: [],
    fileGuidance: 'Nothing to copy: on first start the One-Tap Installer downloads the free Wing Commander Saga data (3.6 GB) to /sdcard/WCSaga/Wing_Commander_Saga. About 9 GB of free space is needed while it installs.',
    sourceStoreName: 'Other'
  },
  'fotg-vr': {
    slug: 'fotg-vr',
    packageName: 'com.bilko.fotgvr',
    installType: 'direct_apk',
    workflowType: 'direct',
    criticalFiles: [],
    fileGuidance: 'Nothing to copy. Since 0.3.x the app\'s One-Tap Installer downloads the free Fate of the Galaxy data on first start (2.6 GB, Wi-Fi) into /sdcard/FotG/FotG_R/.'
  },
  'openarena-vr': {
    slug: 'openarena-vr',
    packageName: 'com.bilko.openarenavr',
    installType: 'direct_apk',
    workflowType: 'direct',
    criticalFiles: [],
    fileGuidance: 'Nothing to copy: the game data is inside the APK (about 400 MB) and unpacks to /sdcard/OpenArenaVR on first start.',
    sourceStoreName: 'Other'
  },
  'urbanterror-vr': {
    slug: 'urbanterror-vr',
    packageName: 'com.bilko.urtquest',
    installType: 'direct_apk',
    workflowType: 'direct',
    criticalFiles: [],
    fileGuidance: 'Nothing to copy: on first start the app downloads the free Urban Terror 4.3.4 data (1.4 GB) to /sdcard/UrTQuest/q3ut4. Existing Urban Terror 4.3 data copied to /sdcard/UrTQuest/q3ut4 is reused.',
    sourceStoreName: 'Other'
  },
  'xwing-revival-vr': {
    slug: 'xwing-revival-vr',
    packageName: 'com.bilko.xwingrevivalvr',
    installType: 'direct_apk',
    workflowType: 'direct',
    criticalFiles: [],
    fileGuidance: 'The full APK has the free X-Wing Revival 0.6.1 game data built in. The first start unpacks it to /sdcard/XWingRevival/. Nothing to copy.',
    sourceStoreName: 'Other'
  },
  'supertuxkart-vr': {
    slug: 'supertuxkart-vr',
    packageName: 'portroyale.online.supertuxkart',
    installType: 'direct_apk',
    workflowType: 'direct',
    criticalFiles: [],
    fileGuidance: 'SuperTuxKart is free and fully inside the APK (about 700 MB). Nothing to copy.',
    sourceStoreName: 'Other'
  },
  'openxw-vr': {
    slug: 'openxw-vr',
    packageName: 'com.bilko.openxwvr',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'From the Steam folder STAR WARS X-Wing, copy collectors_cd to /sdcard/OpenXW/XW94 and remastered to /sdcard/OpenXW/XW98.',
    sourceStoreName: 'Steam',
    targetPath: '/sdcard/OpenXW/',
    folders: [
      {
        id: 'openxw_xw94',
        name: 'X-Wing 1994 data (collectors_cd)',
        folderName: 'XW94',
        targetPath: '/sdcard/OpenXW/XW94/',
        required: true,
        acceptance: 'any-file',
        description: 'The collectors_cd folder from Steam, renamed XW94.'
      },
      {
        id: 'openxw_xw98',
        name: 'X-Wing 1998 data (remastered)',
        folderName: 'XW98',
        targetPath: '/sdcard/OpenXW/XW98/',
        required: true,
        acceptance: 'any-file',
        description: 'The remastered folder from Steam, renamed XW98.'
      }
    ]
  },
  'openxvt-vr': {
    slug: 'openxvt-vr',
    packageName: 'com.bilko.openxvtvr',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Copy your whole Steam folder STAR WARS X-Wing vs TIE Fighter (about 400 MB) to /sdcard/OpenXvT.',
    sourceStoreName: 'Steam',
    targetPath: '/sdcard/OpenXvT/',
    folders: [
      {
        id: 'openxvt_game',
        name: 'X-Wing vs. TIE Fighter game folder',
        folderName: 'OpenXvT',
        targetPath: '/sdcard/OpenXvT/',
        required: true,
        acceptance: 'any-file',
        description: 'The whole Steam folder STAR WARS X-Wing vs TIE Fighter, copied as /sdcard/OpenXvT.'
      }
    ]
  },
  'vpinball-vr': {
    slug: 'vpinball-vr',
    packageName: 'org.vpinball.vpinball_bgfx',
    installType: 'direct_apk',
    workflowType: 'direct',
    criticalFiles: [],
    fileGuidance: 'Nothing to copy: download tables in the app with + → Download from Archive.org. Your own tables go in VPinball/tables/<Table name>/ with their ROMs in pinmame/roms/.',
    sourceStoreName: 'Other'
  },
  'armsx2-3d': {
    slug: 'armsx2-3d',
    packageName: 'com.armsx2',
    installType: 'direct_apk',
    workflowType: 'emulator_roms',
    criticalFiles: [],
    fileGuidance: 'ARMSX2-3D needs a PS2 BIOS dump from your own console and your own PS2 games (.iso, .chd, .cso, .bin/.cue). Put them in /sdcard/Download/ (any folder works), choose the BIOS in the app and point it at the games folder.',
    sourceStoreName: 'Other',
    targetPath: '/sdcard/Download/',
    romExtensions: ['.iso', '.chd', '.cso', '.bin', '.cue', '.gz'],
    romDirectories: ['/sdcard/Download/'],
    folders: [
      {
        id: 'ps2_games',
        name: 'PS2 games',
        folderName: 'Download',
        targetPath: '/sdcard/Download/',
        required: true,
        fileExtensionPattern: '\\.(iso|chd|cso|bin|cue|gz)$',
        description: 'PS2 game in Download (.iso, .chd, .cso, .bin/.cue)'
      }
    ]
  },
  'strikers-quest-mr': {
    slug: 'strikers-quest-mr',
    packageName: 'io.github.newcoke.strikers',
    installType: 'apk_and_assets',
    criticalFiles: [],
    fileGuidance: 'Put the GameCube disc image (.iso, .rvz, or .wia) in /sdcard/Download/ and choose it in the app.',
    targetPath: '/sdcard/Download/',
    folders: [
      {
        id: 'strikers_disc',
        name: 'Super Mario Strikers disc',
        folderName: 'Download',
        targetPath: '/sdcard/Download/',
        required: true,
        fileExtensionPattern: '\\.(iso|rvz|wia)$',
        description: 'Your own .iso, .rvz, or .wia. Choose game file inside the app finds it.'
      }
    ]
  },
  'twilight-princess-vr': {
    slug: 'twilight-princess-vr',
    packageName: 'com.joeyaw.tpvr',
    installType: 'apk_and_assets',
    criticalFiles: []
  },
  'unreal-gold-vr': {
    slug: 'unreal-gold-vr',
    packageName: 'com.ghwstvr.unrealquest',
    installType: 'apk_and_assets',
    criticalFiles: [],
    fileGuidance: 'Owner-confirmed package id. The catalog guide already says to put Unreal Gold in Download and pick it in the first-launch menu. This entry only records the APK package id.'
  },
  'victory-heat-rally-vr': {
    slug: 'victory-heat-rally-vr',
    packageName: 'com.segadreamcat.vhrquest',
    installType: 'apk_and_assets',
    criticalFiles: []
  },
  'virtua-cop-vr': {
    slug: 'virtua-cop-vr',
    packageName: 'io.port0r.virtuacop',
    installType: 'apk_and_assets',
    criticalFiles: [],
    fileGuidance: 'MAME 0.289 sets vcop.zip and model1io2.zip. The Port0r README says Download is the usual folder. Leave them zipped.',
    targetPath: '/sdcard/Download/',
    folders: [
      {
        id: 'vcop_rom',
        name: 'Virtua Cop ROM set',
        folderName: 'Download',
        targetPath: '/sdcard/Download/',
        required: true,
        acceptance: 'expected',
        expectedFiles: ['vcop.zip', 'model1io2.zip'],
        description: 'vcop.zip and model1io2.zip (MAME 0.289). Leave them zipped.'
      }
    ]
  },
  'wave-race-64-vr': {
    slug: 'wave-race-64-vr',
    packageName: 'com.waverace64.questvr',
    installType: 'apk_and_assets',
    criticalFiles: [],
    fileGuidance: 'Wave Race 64 (USA) Rev A, any filename ending in .z64, .n64, or .v64. The first launch asks you to pick the ROM. /sdcard/Download/ is a good place to put it.'
  },
  'wiicompiled-vr-plus': {
    slug: 'wiicompiled-vr-plus',
    packageName: 'org.wiicompiled.quest',
    installType: 'apk_and_assets',
    criticalFiles: []
  },
  'wipeout-rewrite-vr': {
    slug: 'wipeout-rewrite-vr',
    packageName: 'online.portroyale.wipeoutrewritevr',
    installType: 'apk_and_assets',
    criticalFiles: []
  },
  xelee: {
    slug: 'xelee',
    packageName: 'dev.melee.game',
    installType: 'apk_and_assets',
    criticalFiles: [],
    fileGuidance: 'Copy the Melee NTSC-U 1.02 disc image into /sdcard/Download/ (.iso, .gcm, .ciso, or .rvz). The launcher checks it.',
    targetPath: '/sdcard/Download/',
    folders: [
      {
        id: 'xelee_disc',
        name: 'Melee disc image',
        folderName: 'Download',
        targetPath: '/sdcard/Download/',
        required: true,
        fileExtensionPattern: '\\.(iso|gcm|ciso|rvz)$',
        description: 'Super Smash Bros. Melee NTSC-U 1.02 (.iso, .gcm, .ciso, or .rvz).'
      }
    ]
  },
  'xrkart-64': {
    slug: 'xrkart-64',
    packageName: 'com.n64vr.spaghettikart',
    installType: 'apk_and_assets',
    criticalFiles: [],
    fileGuidance: 'Copy the Mario Kart 64 US ROM to /sdcard/Download/ (.z64, .n64, or .v64), then pick it in the launcher.',
    targetPath: '/sdcard/Download/',
    folders: [
      {
        id: 'xrkart_rom',
        name: 'Mario Kart 64 US ROM',
        folderName: 'Download',
        targetPath: '/sdcard/Download/',
        required: true,
        fileExtensionPattern: '\\.(z64|n64|v64)$',
        description: 'US Mario Kart 64 ROM (.z64, .n64, or .v64). The launcher imports the file you pick.'
      }
    ]
  },
  'confidential-mission-vr': {
    slug: 'confidential-mission-vr',
    packageName: 'com.vrlightgunhub.confmiss',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'NAOMI arcade MAME set confmiss (confmiss.zip, confmiss/gds-0001.chd, naomi.zip). Put them in Download.',
    targetPath: '/sdcard/Download/',
    folders: [
      {
        id: 'confmiss_rom',
        name: 'Confidential Mission ROM set',
        folderName: 'Download',
        targetPath: '/sdcard/Download/',
        required: true,
        acceptance: 'expected',
        expectedFiles: ['confmiss.zip', 'naomi.zip'],
        description: 'confmiss.zip and naomi.zip in Download, with confmiss/gds-0001.chd disc.'
      }
    ]
  },
  'lupin-the-third-vr': {
    slug: 'lupin-the-third-vr',
    packageName: 'com.vrlightgunhub.lupin',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Original GDS-0018 NAOMI set lupinshoo (lupinshoo.zip, lupinshoo/gds-0018.chd, naomi.zip). Put them in Download.',
    targetPath: '/sdcard/Download/',
    folders: [
      {
        id: 'lupin_rom',
        name: 'Lupin the Third ROM set',
        folderName: 'Download',
        targetPath: '/sdcard/Download/',
        required: true,
        acceptance: 'expected',
        expectedFiles: ['lupinshoo.zip', 'naomi.zip'],
        description: 'lupinshoo.zip and naomi.zip in Download, with lupinshoo/gds-0018.chd disc.'
      }
    ]
  },
  'ninja-assault-vr': {
    slug: 'ninja-assault-vr',
    packageName: 'com.vrlightgunhub.ninjaassault',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'NAOMI cartridge World NJA2 Ver.A set ninjaslt (ninjaslt.zip and naomi.zip). Put them in Download.',
    targetPath: '/sdcard/Download/',
    folders: [
      {
        id: 'ninjaslt_rom',
        name: 'Ninja Assault ROM set',
        folderName: 'Download',
        targetPath: '/sdcard/Download/',
        required: true,
        acceptance: 'expected',
        expectedFiles: ['ninjaslt.zip', 'naomi.zip'],
        description: 'ninjaslt.zip and naomi.zip in Download. No CHD required.'
      }
    ]
  },
  'death-crimson-ox-vr': {
    slug: 'death-crimson-ox-vr',
    packageName: 'com.vrlightgunhub.deathcrimsonox',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'NAOMI cartridge Japan Rev A set deathcoxj (deathcoxj.zip and naomi.zip). Put them in Download.',
    targetPath: '/sdcard/Download/',
    folders: [
      {
        id: 'deathcoxj_rom',
        name: 'Death Crimson OX ROM set',
        folderName: 'Download',
        targetPath: '/sdcard/Download/',
        required: true,
        acceptance: 'expected',
        expectedFiles: ['deathcoxj.zip', 'naomi.zip'],
        description: 'deathcoxj.zip and naomi.zip in Download. No CHD required.'
      }
    ]
  },
  'survivor2-code-veronica-vr': {
    slug: 'survivor2-code-veronica-vr',
    packageName: 'com.vrlightgunhub.survivor2',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'NAOMI World cartridge set gunsur2 (gunsur2.zip and naomi.zip). Put them in Download.',
    targetPath: '/sdcard/Download/',
    folders: [
      {
        id: 'gunsur2_rom',
        name: 'Survivor 2 Code Veronica ROM set',
        folderName: 'Download',
        targetPath: '/sdcard/Download/',
        required: true,
        acceptance: 'expected',
        expectedFiles: ['gunsur2.zip', 'naomi.zip'],
        description: 'gunsur2.zip and naomi.zip in Download. Free analog stick locomotion.'
      }
    ]
  },
  'mok-vr': {
    slug: 'mok-vr',
    packageName: 'com.vrlightgunhub.mok',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'NAOMI MAME mok set with GDS-0022 disc (mok.zip, mok/gds-0022.chd, naomi.zip). Put them in Download.',
    targetPath: '/sdcard/Download/',
    folders: [
      {
        id: 'mok_rom',
        name: 'The Maze of the Kings ROM set',
        folderName: 'Download',
        targetPath: '/sdcard/Download/',
        required: true,
        acceptance: 'expected',
        expectedFiles: ['mok.zip', 'naomi.zip'],
        description: 'mok.zip and naomi.zip in Download, with mok/gds-0022.chd disc.'
      }
    ]
  },
  wakerquest: {
    slug: 'wakerquest',
    packageName: 'io.github.wakerquest',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Transfer your uncompressed Wind Waker GameCube ISO (GZLP01.iso or GZLE01.iso) into /sdcard/Download/. The app reads it from Download.',
    sourceStoreName: 'Other',
    targetPath: '/sdcard/Download/',
    altPaths: ['/sdcard/Android/data/io.github.wakerquest/files/'],
    folders: [
      {
        id: 'wakerquest_iso',
        name: 'The Wind Waker ISO',
        folderName: 'Download',
        targetPath: '/sdcard/Download/',
        altPaths: ['/sdcard/Android/data/io.github.wakerquest/files/'],
        required: true,
        fileExtensionPattern: '\\.iso$',
        description: 'Uncompressed GameCube ISO of The Wind Waker (European GZLP01 or USA GZLE01).'
      }
    ]
  },
  'ghost-squad-evolution-vr': {
    slug: 'ghost-squad-evolution-vr',
    packageName: 'org.lindbergh.gse.vr',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: ['vsg_l/vsg'],
    fileGuidance: 'Copy your whole Ghost Squad Evolution vsg_l folder into /sdcard/GhostSquadEvolution/, so the executable is at /sdcard/GhostSquadEvolution/vsg_l/vsg. The app runs only the game version it was built from.',
    sourceStoreName: 'Other',
    targetPath: '/sdcard/GhostSquadEvolution/',
    folders: [
      {
        id: 'gse_vsg_l',
        name: 'Ghost Squad Evolution game folder',
        folderName: 'vsg_l',
        targetPath: '/sdcard/GhostSquadEvolution/vsg_l/',
        required: true,
        acceptance: 'expected',
        expectedFiles: ['vsg'],
        description: 'The whole vsg_l folder from your Lindbergh copy. The vsg executable has to sit directly inside it.'
      }
    ]
  },
  'hotd4-vr': {
    slug: 'hotd4-vr',
    packageName: 'org.lindbergh.hotd4.vr',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: ['elf/hod4M.elf'],
    fileGuidance: 'Copy the elf, fs and drv folders of your House of the Dead 4 copy into /sdcard/HouseOfTheDead4/, so the executable is at /sdcard/HouseOfTheDead4/elf/hod4M.elf. The app runs only the game version it was built from.',
    sourceStoreName: 'Other',
    targetPath: '/sdcard/HouseOfTheDead4/',
    folders: [
      {
        id: 'hotd4_elf',
        name: 'Game executable (elf)',
        folderName: 'elf',
        targetPath: '/sdcard/HouseOfTheDead4/elf/',
        required: true,
        acceptance: 'expected',
        expectedFiles: ['hod4M.elf'],
        description: 'The elf folder with hod4M.elf inside.'
      },
      {
        id: 'hotd4_fs',
        name: 'Game filesystem (fs)',
        folderName: 'fs',
        targetPath: '/sdcard/HouseOfTheDead4/fs/',
        required: true,
        acceptance: 'any-file',
        description: 'The fs folder from your copy.'
      },
      {
        id: 'hotd4_drv',
        name: 'Game drivers (drv)',
        folderName: 'drv',
        targetPath: '/sdcard/HouseOfTheDead4/drv/',
        required: true,
        acceptance: 'any-file',
        description: 'The drv folder from your copy.'
      }
    ]
  },
  'hotd4-special-vr': {
    slug: 'hotd4-special-vr',
    packageName: 'org.lindbergh.hotd4sp.vr',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: ['elf/hod4M.elf'],
    fileGuidance: 'Copy the elf and fs folders of your House of the Dead 4 Special copy into /sdcard/HouseOfTheDead4Special/, so the executable is at /sdcard/HouseOfTheDead4Special/elf/hod4M.elf. This is not the House of the Dead 4 folder. The app runs only the game version it was built from.',
    sourceStoreName: 'Other',
    targetPath: '/sdcard/HouseOfTheDead4Special/',
    folders: [
      {
        id: 'hotd4sp_elf',
        name: 'Game executable (elf)',
        folderName: 'elf',
        targetPath: '/sdcard/HouseOfTheDead4Special/elf/',
        required: true,
        acceptance: 'expected',
        expectedFiles: ['hod4M.elf'],
        description: 'The elf folder with hod4M.elf inside.'
      },
      {
        id: 'hotd4sp_fs',
        name: 'Game filesystem (fs)',
        folderName: 'fs',
        targetPath: '/sdcard/HouseOfTheDead4Special/fs/',
        required: true,
        acceptance: 'any-file',
        description: 'The fs folder from your copy.'
      }
    ]
  },
  'lets-go-jungle-vr': {
    slug: 'lets-go-jungle-vr',
    packageName: 'org.lindbergh.lgj.vr',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: ['lgj_final'],
    fileGuidance: 'Copy lgj_final and the data, shader and extraShader folders of your Let\'s Go Jungle! copy into /sdcard/LetsGoJungle/, so the executable is at /sdcard/LetsGoJungle/lgj_final. The app runs only the game version it was built from.',
    sourceStoreName: 'Other',
    targetPath: '/sdcard/LetsGoJungle/',
    folders: [
      {
        id: 'lgj_root',
        name: 'Game executable (lgj_final)',
        folderName: 'LetsGoJungle',
        targetPath: '/sdcard/LetsGoJungle/',
        required: true,
        acceptance: 'expected',
        expectedFiles: ['lgj_final'],
        description: 'lgj_final directly inside /sdcard/LetsGoJungle/.'
      },
      {
        id: 'lgj_data',
        name: 'Game data (data)',
        folderName: 'data',
        targetPath: '/sdcard/LetsGoJungle/data/',
        required: true,
        acceptance: 'any-file',
        description: 'The data folder from your copy.'
      },
      {
        id: 'lgj_shader',
        name: 'Shaders (shader)',
        folderName: 'shader',
        targetPath: '/sdcard/LetsGoJungle/shader/',
        required: true,
        acceptance: 'any-file',
        description: 'The shader folder from your copy.'
      },
      {
        id: 'lgj_extra_shader',
        name: 'Extra shaders (extraShader)',
        folderName: 'extraShader',
        targetPath: '/sdcard/LetsGoJungle/extraShader/',
        required: true,
        acceptance: 'any-file',
        description: 'The extraShader folder from your copy.'
      }
    ]
  },
  'teraburst-vr': {
    slug: 'teraburst-vr',
    packageName: 'com.vrlightgunhub.teraburst',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Teraburst, July 17, 1998 US UEL (MAME set terabrst): the complete terabrst.zip in Download. Keep it zipped. No CHD and no BIOS are required.',
    targetPath: '/sdcard/Download/',
    folders: [
      {
        id: 'terabrst_rom',
        name: 'Teraburst ROM set',
        folderName: 'Download',
        targetPath: '/sdcard/Download/',
        required: true,
        acceptance: 'expected',
        expectedFiles: ['terabrst.zip'],
        description: 'terabrst.zip in Download. No CHD or BIOS required.'
      }
    ]
  },
  'virtua-cop-2-vr': {
    slug: 'virtua-cop-2-vr',
    packageName: 'com.vrlightgunhub.vcop2',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Virtua Cop 2 v0.2.14: vcop2.zip and the billboard firmware segabill.zip in Download (or one vcop2.zip with all 31 payloads). Keep them packed. No CHD.',
    targetPath: '/sdcard/Download/',
    folders: [
      {
        id: 'vcop2_rom',
        name: 'Virtua Cop 2 ROM set',
        folderName: 'Download',
        targetPath: '/sdcard/Download/',
        required: true,
        acceptance: 'expected',
        expectedFiles: ['vcop2.zip'],
        description: 'vcop2.zip in Download, plus segabill.zip unless it is already inside. No CHD required.'
      }
    ]
  },
  'gunblade-ny-vr': {
    slug: 'gunblade-ny-vr',
    packageName: 'com.vrlightgunhub.gunbladeny',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Gunblade NY v0.1.0-beta: the Revision A gunblade.zip (18 payloads) in Download. A split set also needs segabill.zip. Keep it packed. No CHD.',
    targetPath: '/sdcard/Download/',
    folders: [
      {
        id: 'gunblade_rom',
        name: 'Gunblade NY ROM set',
        folderName: 'Download',
        targetPath: '/sdcard/Download/',
        required: true,
        acceptance: 'expected',
        expectedFiles: ['gunblade.zip'],
        description: 'gunblade.zip (Revision A) in Download. A split set also needs segabill.zip.'
      }
    ]
  },
  'behind-enemy-lines-vr': {
    slug: 'behind-enemy-lines-vr',
    packageName: 'com.vrlightgunhub.bel',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Behind Enemy Lines v0.1.1-beta: bel.zip with all 31 payloads in Download. Keep it packed. No CHD or billboard firmware.',
    targetPath: '/sdcard/Download/',
    folders: [
      {
        id: 'bel_rom',
        name: 'Behind Enemy Lines ROM set',
        folderName: 'Download',
        targetPath: '/sdcard/Download/',
        required: true,
        acceptance: 'expected',
        expectedFiles: ['bel.zip'],
        description: 'bel.zip in Download. No CHD or billboard firmware required.'
      }
    ]
  },
  'rail-chase-2-vr': {
    slug: 'rail-chase-2-vr',
    packageName: 'com.vrlightgunhub.rchase2',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Rail Chase 2 v0.1.0-beta: the Revision A rchase2.zip (23 payloads) in Download. A split set also needs segabill.zip. Keep it packed. No CHD.',
    targetPath: '/sdcard/Download/',
    folders: [
      {
        id: 'rchase2_rom',
        name: 'Rail Chase 2 ROM set',
        folderName: 'Download',
        targetPath: '/sdcard/Download/',
        required: true,
        acceptance: 'expected',
        expectedFiles: ['rchase2.zip'],
        description: 'rchase2.zip (Revision A) in Download. A split set also needs segabill.zip.'
      }
    ]
  },
  'carnevil-vr': {
    slug: 'carnevil-vr',
    packageName: 'com.vrlightgunhub.carnevil',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'CarnEvil v1.0.3: carnevil.zip in Download (keep it packed) and the matching disc image at Download/carnevil/carnevil.chd. No BIOS is required.',
    targetPath: '/sdcard/Download/',
    folders: [
      {
        id: 'carnevil_rom',
        name: 'CarnEvil ROM set',
        folderName: 'Download',
        targetPath: '/sdcard/Download/',
        required: true,
        acceptance: 'expected',
        expectedFiles: ['carnevil.zip'],
        description: 'carnevil.zip in Download.'
      },
      {
        id: 'carnevil_chd',
        name: 'CarnEvil disc image',
        folderName: 'carnevil',
        targetPath: '/sdcard/Download/carnevil/',
        required: true,
        acceptance: 'expected',
        expectedFiles: ['carnevil.chd'],
        description: 'carnevil.chd inside a carnevil folder in Download.'
      }
    ]
  },
  'mystical-ninja-vr': {
    slug: 'mystical-ninja-vr',
    packageName: 'com.goemon64.recompiled',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Put your North American Mystical Ninja Starring Goemon ROM on the headset, for example in /sdcard/Download/, and choose it in the start window on first launch.',
    targetPath: '/sdcard/Download/',
    folders: [
      {
        id: 'goemon_rom',
        name: 'Mystical Ninja Starring Goemon ROM',
        folderName: 'Download',
        targetPath: '/sdcard/Download/',
        required: true,
        fileExtensionPattern: '\\.(z64|n64|v64)$',
        description: 'USA .z64, .n64, or .v64. The start window checks the file and remembers it.'
      }
    ]
  },
  'sin-and-punishment-vr': {
    slug: 'sin-and-punishment-vr',
    packageName: 'com.sinandpunishment.recompiled',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Put your Sin and Punishment ROM (.z64, .n64 or .v64; Japanese or the English fan translation) on the headset, for example in /sdcard/Download/, and choose it in the ROM window on first launch. HD texture packs go in Android/data/com.sinandpunishment.recompiled/files/snprecomp/texture_packs/.',
    targetPath: '/sdcard/Download/',
    folders: [
      {
        id: 'snp_rom',
        name: 'Sin and Punishment ROM',
        folderName: 'Download',
        targetPath: '/sdcard/Download/',
        required: true,
        fileExtensionPattern: '\\.(z64|n64|v64)$',
        description: '.z64, .n64, or .v64. The ROM window copies it into the app once.'
      }
    ]
  },
  'scud-race-vr': {
    slug: 'scud-race-vr',
    packageName: 'io.port0r.scudrace',
    installType: 'apk_and_assets',
    workflowType: 'emulator_roms',
    criticalFiles: [],
    fileGuidance: 'MAME 0.289 set scud.zip. The Port0r README says Download is the usual folder; the app also searches the rest of storage.',
    targetPath: '/sdcard/Download/',
    folders: [
      {
        id: 'scud_rom',
        name: 'Scud Race ROM set',
        folderName: 'Download',
        targetPath: '/sdcard/Download/',
        required: true,
        acceptance: 'expected',
        expectedFiles: ['scud.zip'],
        description: 'scud.zip (MAME 0.289). Leave it zipped.'
      }
    ]
  },
  'metroid-prime-2-vr': {
    slug: 'metroid-prime-2-vr',
    packageName: 'org.primedgun.echoes',
    installType: 'apk_and_assets',
    workflowType: 'emulator_roms',
    criticalFiles: [],
    fileGuidance: 'PrimedGun Echoes needs your own Metroid Prime 2: Echoes GameCube disc image (USA G2ME01 is the tested release). The Quest file list accepts .iso (including .nkit.iso), .gcm, .rvz, .wia, .ciso and .wbfs. Put it anywhere you can reach, for example /sdcard/Download/, then choose it with Select Game in the launcher.',
    sourceStoreName: 'Other',
    targetPath: '/sdcard/Download/',
    romExtensions: ['.iso', '.gcm', '.rvz', '.wia', '.ciso', '.wbfs'],
    romDirectories: ['/sdcard/Download/'],
    folders: [
      {
        id: 'echoes_disc',
        name: 'Metroid Prime 2: Echoes GameCube disc',
        folderName: 'Download',
        targetPath: '/sdcard/Download/',
        required: true,
        fileExtensionPattern: '\\.(iso|gcm|rvz|wia|ciso|wbfs)$',
        description: 'GameCube disc image (.iso, .nkit.iso, .gcm, .rvz, .wia, .ciso, .wbfs). Select Game copies it in.'
      }
    ]
  },
  'xonotic-vr': {
    slug: 'xonotic-vr',
    packageName: 'com.sgtbilko.xonoticquest',
    installType: 'direct_apk',
    workflowType: 'direct',
    criticalFiles: [],
    fileGuidance: 'Nothing to copy: the Xonotic 0.8.6 game data is inside the APK (about 1.1 GB) and unpacks to /sdcard/XonoticVR (about 1.8 GB) on first start. Keep about 3 GB free.',
    sourceStoreName: 'Other'
  },
  'strikers-charged-vr': {
    slug: 'strikers-charged-vr',
    packageName: 'io.github.lancesweatpants.strikerscharged',
    installType: 'apk_and_assets',
    workflowType: 'emulator_roms',
    criticalFiles: [],
    fileGuidance: 'Put your own Mario Strikers Charged Wii disc image (USA R4QE01 revision 1, as .iso, .rvz or .wia) in /sdcard/Download/ and choose it with Choose game file in the app. Other regions and revisions do not work yet.',
    sourceStoreName: 'Other',
    targetPath: '/sdcard/Download/',
    romExtensions: ['.iso', '.rvz', '.wia'],
    romDirectories: ['/sdcard/Download/'],
    folders: [
      {
        id: 'strikers_charged_disc',
        name: 'Mario Strikers Charged disc',
        folderName: 'Download',
        targetPath: '/sdcard/Download/',
        required: true,
        fileExtensionPattern: '\\.(iso|rvz|wia)$',
        description: 'Your own USA (R4QE01) revision 1 disc image as .iso, .rvz or .wia. Choose game file inside the app finds it.'
      }
    ]
  },
  'lba2-vr': {
    slug: 'lba2-vr',
    packageName: 'org.lbalab.lba2cc',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Copy the LBA2 data folder from your own GOG, Steam or retail copy (the folder with lba2.hqr, plus music, video and vox next to it) into /sdcard/lba2cc/. The game also finds it under a Common or CommonClassic subfolder. If the game cannot read it, allow All files access for the app in Quest Settings.',
    sourceStoreName: 'Other',
    targetPath: '/sdcard/lba2cc/',
    folders: [
      {
        id: 'lba2_data',
        name: 'LBA2 game data',
        folderName: 'lba2cc',
        targetPath: '/sdcard/lba2cc/',
        required: true,
        description: 'The LBA2 data folder from your own copy (lba2.hqr, music, video, vox...).'
      }
    ]
  },
  'south-park-vr': {
    slug: 'south-park-vr',
    packageName: 'com.southpark.recompiled',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Put your South Park (USA) ROM (.z64, .n64 or .v64, any file name) on the headset, for example in /sdcard/Download/, and choose it in the start window on first launch.',
    targetPath: '/sdcard/Download/',
    folders: [
      {
        id: 'south_park_rom',
        name: 'South Park ROM',
        folderName: 'Download',
        targetPath: '/sdcard/Download/',
        required: true,
        fileExtensionPattern: '\\.(z64|n64|v64)$',
        description: '.z64, .n64, or .v64. The start window copies it into the app once.'
      }
    ]
  },
  'gran-turismo-3-vr': {
    slug: 'gran-turismo-3-vr',
    packageName: 'org.gt3revisited.gt3r',
    installType: 'apk_and_assets',
    workflowType: 'emulator_roms',
    criticalFiles: [],
    fileGuidance: 'Copy an .iso image of your own Gran Turismo 3 A-Spec disc into /sdcard/Download/, then choose Open disc image in the app. NTSC-U (SCUS-97102) is the verified region. Only .iso images are accepted.',
    targetPath: '/sdcard/Download/',
    folders: [
      {
        id: 'gt3_disc',
        name: 'Gran Turismo 3 A-Spec disc image',
        folderName: 'Download',
        targetPath: '/sdcard/Download/',
        required: true,
        fileExtensionPattern: '\\.iso$',
        description: 'An .iso of your own Gran Turismo 3 A-Spec disc. The app remembers the path and your last five discs.'
      }
    ]
  },
  'wwf-no-mercy-vr': {
    slug: 'wwf-no-mercy-vr',
    packageName: 'com.nomercyrecomp.questvr',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Put your North American (USA) Rev 1 / "Rev A" WWF No Mercy ROM on the headset, for example in /sdcard/Download/, and provide it in the main menu. No separate extraction step is needed.',
    targetPath: '/sdcard/Download/',
    folders: [
      {
        id: 'nomercy_rom',
        name: 'WWF No Mercy ROM',
        folderName: 'Download',
        targetPath: '/sdcard/Download/',
        required: true,
        fileExtensionPattern: '\\.(z64|n64|v64)$',
        description: 'North American Rev 1 / Rev A ROM. The game loads its assets from it.'
      }
    ]
  },
  'opentie-vr': {
    slug: 'opentie-vr',
    packageName: 'com.bilko.opentievr',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'From your Steam folder "STAR WARS Tie Fighter", copy collectors_cd to /sdcard/OpenTIE/TIE95 and remastered to /sdcard/OpenTIE/TIE98. Allow "access to all files" when the app asks. Optional: the X-Wing Alliance folder in /sdcard/OpenXWA (or TIECOCKPIT.OPT in /sdcard/OpenTIE/) adds the TIE Defender and Missile Boat cockpits.',
    sourceStoreName: 'Steam',
    targetPath: '/sdcard/OpenTIE/',
    folders: [
      {
        id: 'opentie_tie95',
        name: 'TIE Fighter 1995 data (collectors_cd)',
        folderName: 'TIE95',
        targetPath: '/sdcard/OpenTIE/TIE95/',
        required: true,
        acceptance: 'any-file',
        description: 'The collectors_cd folder from your Steam install, renamed TIE95.'
      },
      {
        id: 'opentie_tie98',
        name: 'TIE Fighter 1998 data (remastered)',
        folderName: 'TIE98',
        targetPath: '/sdcard/OpenTIE/TIE98/',
        required: true,
        acceptance: 'any-file',
        description: 'The remastered folder from your Steam install, renamed TIE98.'
      }
    ]
  },
  'daggerfall-unity-vr': {
    slug: 'daggerfall-unity-vr',
    packageName: 'com.dfworkshop.dfuquest3',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Push the arena2 folder of a DOS Daggerfall install (free on Steam) into the app\'s own storage with adb: adb push <path>/Daggerfall/arena2 /storage/emulated/0/Android/data/com.dfworkshop.dfuquest3/files/Daggerfall/arena2. Scoped storage only lets the app read its own directory. Keep AntialiasingMethod=0 in settings.ini.',
    targetPath: '/sdcard/Android/data/com.dfworkshop.dfuquest3/files/Daggerfall/arena2/',
    folders: [
      {
        id: 'dfu_arena2',
        name: 'Daggerfall game data (arena2)',
        folderName: 'arena2',
        targetPath: '/sdcard/Android/data/com.dfworkshop.dfuquest3/files/Daggerfall/arena2/',
        required: true,
        acceptance: 'confirm',
        description: 'The arena2 folder pushed with adb. USB cannot list another app\'s Android/data folder, so confirm after the push.'
      }
    ]
  },
  'bugdom-vr': {
    slug: 'bugdom-vr',
    packageName: 'io.jor.bugdom',
    installType: 'direct_apk',
    workflowType: 'direct',
    criticalFiles: [],
    fileGuidance: 'The Bugdom VR APK bundles the full game data (CC BY-NC-SA 4.0). Sideload the APK and launch.',
    sourceStoreName: 'Other'
  },
  'bugdom-2-vr': {
    slug: 'bugdom-2-vr',
    packageName: 'io.jor.bugdom2',
    installType: 'direct_apk',
    workflowType: 'direct',
    criticalFiles: [],
    fileGuidance: 'The Bugdom 2 VR APK bundles the full game data. Sideload the APK and launch.',
    sourceStoreName: 'Other'
  },
  'jurassic-park-arcade-vr': {
    slug: 'jurassic-park-arcade-vr',
    packageName: 'com.jp2015.vr',
    installType: 'pc_builder_required',
    workflowType: 'smart_converter',
    pcToolName: 'tools/quest/build_apk.sh',
    criticalFiles: [],
    fileGuidance: 'Raw Thrills\' Jurassic Park Arcade contains proprietary arcade code, so no precompiled APK is distributed. On a PC, the recompilation tools translate your arcade dump to C and compile the Quest APK with Android NDK.',
    sourceStoreName: 'Other',
    targetPath: '/sdcard/Android/data/com.jp2015.vr/files/game/'
  },
  'umbrella-chronicles-vr': {
    slug: 'umbrella-chronicles-vr',
    packageName: 'org.uc.umbrellachronicles.vr',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Put your own NTSC-U (RBUE08) disc image as a single .wbfs or .iso, plus a 16-byte common-key.bin, in /sdcard/UmbrellaChronicles/ (or /sdcard/Download/). Keep the key in the same folder as the image. .rvz, .ciso, .wia and split .wbf1 files are not read.',
    sourceStoreName: 'Nintendo Wii Disc',
    targetPath: '/sdcard/UmbrellaChronicles/',
    altPaths: ['/sdcard/Download/'],
    folders: [
      {
        id: 'uc_disc',
        name: 'Umbrella Chronicles disc image (RBUE08)',
        folderName: 'UmbrellaChronicles',
        targetPath: '/sdcard/UmbrellaChronicles/',
        altPaths: ['/sdcard/Download/'],
        required: true,
        fileExtensionPattern: '\\.(wbfs|iso)$',
        description: 'North American disc image as one .wbfs or .iso file. Any file name works.'
      },
      {
        id: 'uc_key',
        name: 'Wii common key',
        folderName: 'UmbrellaChronicles',
        targetPath: '/sdcard/UmbrellaChronicles/',
        altPaths: ['/sdcard/Download/'],
        required: true,
        expectedFiles: ['common-key.bin'],
        acceptance: 'expected',
        description: '16-byte common-key.bin, in the same folder as the image.'
      }
    ]
  },
  'lunacid-vr': {
    slug: 'lunacid-vr',
    packageName: 'com.AkumaKira.LunacidVR',
    installType: 'pc_builder_required',
    workflowType: 'smart_converter',
    pcToolName: 'lunacid_vr.py (setup.ps1 / setup.sh)',
    criticalFiles: [],
    fileGuidance: 'No APK is distributed. On a Windows or Mac PC, the setup script takes your own Steam copy of Lunacid, builds the game with Unity and installs the APK and its OBB on the Quest over USB. Run the same line again to update; your saves stay.',
    sourceStoreName: 'Steam',
    targetPath: '/sdcard/Android/obb/com.AkumaKira.LunacidVR/'
  },
  'silent-scope-vr': {
    slug: 'silent-scope-vr',
    packageName: 'com.vrlightgunhub.silentscope',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Your own Silent Scope (USA) Dreamcast V1.000 disc: the .cue and all three .bin tracks, extracted from any archive. Copy them to the headset (Download is fine), then pick the CUE and all three BINs together in the app. It keeps its own working copy.',
    sourceStoreName: 'Dreamcast Disc',
    targetPath: '/sdcard/Download/',
    folders: [
      {
        id: 'silent_scope_disc',
        name: 'Silent Scope (USA) Dreamcast disc',
        folderName: 'Download',
        targetPath: '/sdcard/Download/',
        required: true,
        acceptance: 'expected',
        expectedFiles: ['Silent Scope (USA).cue'],
        description: 'Silent Scope (USA).cue and its three Track .bin files, to pick together in the app.'
      }
    ]
  },
  'virtuatennis3-vr': {
    slug: 'virtuatennis3-vr',
    packageName: 'org.lindbergh.vt3.vr',
    installType: 'pc_builder_required',
    workflowType: 'smart_converter',
    pcToolName: 'scripts/build-quest-from-my-copy.sh / build-quest-windows.ps1',
    criticalFiles: [],
    fileGuidance: 'No APK is distributed. On a Mac or Windows PC, the build script recompiles your own Virtua Tennis 3 arcade folder (disk0) to C, builds the Quest APK and, with --install, copies the game files the app reads to /sdcard/VirtuaTennis3/ on the headset.',
    sourceStoreName: 'Other',
    targetPath: '/sdcard/VirtuaTennis3/'
  },
  'bioshock-infinite-quest': {
    slug: 'bioshock-infinite-quest',
    packageName: 'com.bsiquest.game',
    installType: 'pc_builder_required',
    workflowType: 'smart_converter',
    pcToolName: 'BSI-Quest-Installer (Install.bat)',
    criticalFiles: [],
    fileGuidance: 'On a Windows PC, Install.bat from BSI-Quest-Installer.zip finds your Steam copy of BioShock Infinite (the exact Steam build), installs the APK and the Vulkan driver, and copies the game data to the Quest over USB. GOG and Epic copies are not supported yet.',
    sourceStoreName: 'Steam',
    targetPath: '/sdcard/Android/data/com.bsiquest.game/'
  },
  'futurama-quest': {
    slug: 'futurama-quest',
    packageName: 'com.futuramarecomp.app',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Your own Xbox Futurama disc (NTSC-U or PAL) as an ISO whose filename contains "futurama", or as extracted files with default.xbe. Put it in /sdcard/Futurama/ (or Download, or the app\'s Android/data files folder).',
    sourceStoreName: 'Other',
    targetPath: '/sdcard/Futurama/',
    folders: [
      {
        id: 'futurama_iso',
        name: 'Futurama Xbox disc image',
        folderName: 'Futurama',
        targetPath: '/sdcard/Futurama/',
        altPaths: ['/sdcard/Download/', '/sdcard/Android/data/com.futuramarecomp.app/files/'],
        required: true,
        acceptance: 'expected-or-extension',
        expectedFiles: ['default.xbe'],
        fileExtensionPattern: 'futurama.*\\.iso$',
        description: 'Your Futurama ISO (any name with "futurama"), or default.xbe and its extracted files.'
      }
    ]
  },
  'rage-racer-vr': {
    slug: 'rage-racer-vr',
    packageName: 'org.rageracer.quest',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Put your Rage Racer disc image on the headset, for example in Download. Keep every BIN track alongside its CUE, or use a CHD with Rage Racer in its name. Select it in the setup panel.',
    sourceStoreName: 'Other',
    targetPath: '/sdcard/Download/',
    folders: [{
      id: 'rage_racer_disc', name: 'Rage Racer disc image', folderName: 'Download',
      targetPath: '/sdcard/Download/', required: true, acceptance: 'confirm',
      description: 'CUE with all BIN tracks, or a CHD with Rage Racer in its name. Use the in-app setup panel.'
    }]
  },
  'scp-containment-breach-vr': {
    slug: 'scp-containment-breach-vr',
    packageName: 'org.scpcb.questvr',
    installType: 'direct_apk',
    workflowType: 'direct',
    criticalFiles: [],
    fileGuidance: 'The release APK bundles the free original game files. Install the APK and launch.',
    sourceStoreName: 'Other'
  },
  'warioware-twisted-vr': {
    slug: 'warioware-twisted-vr',
    packageName: 'com.wariowaretwistedrecomp.quest',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Put your WarioWare: Twisted! (USA) GBA ROM on the headset, for example in Download, then pick it with Select ROM on first launch. No GBA BIOS is needed.',
    sourceStoreName: 'Other',
    targetPath: '/sdcard/Download/',
    folders: [{
      id: 'warioware_twisted_rom', name: 'WarioWare: Twisted! ROM', folderName: 'Download',
      targetPath: '/sdcard/Download/', required: true, acceptance: 'confirm',
      description: 'WarioWare - Twisted! (USA) .gba ROM. Select it in the app on first launch.'
    }]
  },
  'bully-vr': {
    slug: 'bully-vr',
    packageName: 'org.dolphinemu.dolphinemu.quest.bully.recover2',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Put your own US Wii disc image of Bully: Scholarship Edition (RB7E54) in a folder named "Bully VR", then add that folder with Add Games in the app.',
    sourceStoreName: 'Nintendo Wii Disc',
    targetPath: '/sdcard/Bully VR/',
    folders: [{
      id: 'bully_disc', name: 'Bully: Scholarship Edition disc', folderName: 'Bully VR',
      targetPath: '/sdcard/Bully VR/', required: true, acceptance: 'confirm',
      description: 'US Wii disc image (RB7E54). Add the folder with Add Games / Add folder in the app.'
    }]
  },
  'vtmb-resource-vr': {
    slug: 'vtmb-resource-vr',
    packageName: 'diy.resource.vtmb.vulkan',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Launch the app once and allow file access so it creates /sdcard/vtmb. Then copy your Steam or GOG Vampire folder and the Unofficial Patch pack into /sdcard/vtmb.',
    sourceStoreName: 'Steam',
    targetPath: '/sdcard/vtmb/',
    folders: [{
      id: 'vtmb_files', name: 'Bloodlines game files and patch', folderName: 'vtmb',
      targetPath: '/sdcard/vtmb/', required: true, acceptance: 'confirm',
      description: 'Vampire/ (with pack000.vpk), Unofficial_Patch/, credits/ and pack.json from the release pack.'
    }]
  },
  'black-vr': {
    slug: 'black-vr',
    packageName: 'com.bassquake.black.vr',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Open Black VR once and allow all files access, so it creates Android/data/com.bassquake.black.vr/files/assets. Then copy your Xbox Black .iso (or default.xbe with its data folders) into that assets folder. If USB cannot list Android/data, confirm after you have copied the files.',
    sourceStoreName: 'Other',
    targetPath: '/sdcard/Android/data/com.bassquake.black.vr/files/assets/',
    folders: [{
      id: 'black_disc', name: 'Black (Xbox) game files', folderName: 'assets',
      targetPath: '/sdcard/Android/data/com.bassquake.black.vr/files/assets/', required: true, acceptance: 'confirm',
      description: 'Your Xbox Black (USA or Europe) .iso, or default.xbe with its data folders.'
    }]
  },
  'borderlands-2-vr-standalone': {
    slug: 'borderlands-2-vr-standalone',
    packageName: 'com.bl2vrport.borderlands2vr',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Open the app once and allow file access so it creates /sdcard/Borderlands2VR/. Then download the game from Steam inside the launcher, or copy Binaries, Engine, Gearbox, WillowGame and DLC from steamapps/common/Borderlands 2 VR into /sdcard/Borderlands2VR/ (about 10.8 GB).',
    sourceStoreName: 'Steam',
    targetPath: '/sdcard/Borderlands2VR/',
    folders: [{
      id: 'bl2vr_files', name: 'Borderlands 2 VR game files', folderName: 'Borderlands2VR',
      targetPath: '/sdcard/Borderlands2VR/', required: true, acceptance: 'confirm',
      description: 'Binaries, Engine, Gearbox, WillowGame and DLC from your Steam install, or downloaded by the launcher.'
    }]
  },
  'mareshine-quest': {
    slug: 'mareshine-quest',
    packageName: 'io.github.them3dium.mareshine.quest',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Put your Super Mario Sunshine disc image (GMSE01, revision 0, .iso) on the headset, for example in Download, then pick it in the app under Settings → Game → Disc image.',
    sourceStoreName: 'Other',
    targetPath: '/sdcard/Download/',
    folders: [{
      id: 'sms_disc', name: 'Super Mario Sunshine disc image', folderName: 'Download',
      targetPath: '/sdcard/Download/', required: true, acceptance: 'confirm',
      description: 'North American GMSE01 revision 0 .iso. Select it in the app.'
    }]
  },
  'redriver-vr-enhanced': {
    slug: 'redriver-vr-enhanced',
    packageName: 'io.github.opendriver2.quest',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Copy both Driver 2 PlayStation disc images (and optionally Driver USA) into Download, then pick them with Select Driver 2 discs in the app. Raw Mode 2 BIN or IMG keeps the movies.',
    sourceStoreName: 'Other',
    targetPath: '/sdcard/Download/',
    folders: [{
      id: 'driver2_discs', name: 'Driver 2 disc images', folderName: 'Download',
      targetPath: '/sdcard/Download/', required: true, acceptance: 'confirm',
      description: 'Driver 2 disc 1 and disc 2 (BIN, IMG or ISO), plus Driver (USA) if you have it. Select them in the app.'
    }]
  },
  'timesplitters-future-perfect-vr': {
    slug: 'timesplitters-future-perfect-vr',
    packageName: 'org.tsfp.quest',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Open the app once, then put your US Xbox ISO in Android/data/org.tsfp.quest/files/ and press Import, or copy the extracted game as files/game/ with default.xbe, pak/ and xmv/. If USB cannot list Android/data, confirm after you have copied the files.',
    sourceStoreName: 'Other',
    targetPath: '/sdcard/Android/data/org.tsfp.quest/files/',
    folders: [{
      id: 'tsfp_game', name: 'TimeSplitters: Future Perfect game', folderName: 'files',
      targetPath: '/sdcard/Android/data/org.tsfp.quest/files/', required: true, acceptance: 'confirm',
      description: 'US Xbox ISO (title 45410066) to import, or game/ with default.xbe, pak/ and xmv/.'
    }]
  },
  'surgeon-simulator-vr': {
    slug: 'surgeon-simulator-vr',
    packageName: 'com.lauti8483.surgeonquest3',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Copy your PC Surgeon Simulator: Experience Reality folder (with SSER.exe and SSER_Data) to the headset, then select that folder in the launcher. It checks 138 files before Launch.',
    sourceStoreName: 'Steam'
  },
  'gran-turismo-4-vr': {
    slug: 'gran-turismo-4-vr',
    packageName: 'org.gt4revisited.gt4r',
    installType: 'apk_and_assets',
    workflowType: 'emulator_roms',
    criticalFiles: [],
    fileGuidance: 'Copy a disc image of your own Gran Turismo 4 (.iso or .chd) to the headset, for example in /sdcard/Download/, then start GT4 Revisited, choose Choose a disc image and pick it. The app remembers it.',
    targetPath: '/sdcard/Download/',
    folders: [
      {
        id: 'gt4_disc',
        name: 'Gran Turismo 4 disc image',
        folderName: 'Download',
        targetPath: '/sdcard/Download/',
        required: true,
        fileExtensionPattern: '\\.(iso|chd)$',
        description: 'An .iso or .chd of your own Gran Turismo 4 disc (US SCUS-97328, PAL SCES-51719, Japan, Korea, Asia or Prologue). Pick it in the app.'
      }
    ]
  },
  'm64plus-quest': {
    slug: 'm64plus-quest',
    packageName: 'org.mupen64plusae.v3.quest',
    installType: 'apk_and_assets',
    workflowType: 'emulator_roms',
    criticalFiles: [],
    fileGuidance: 'Copy your own N64 ROMs to a folder on the headset, for example /sdcard/Download/, then open Add ROMs in the app and point it at that folder.',
    sourceStoreName: 'Other',
    targetPath: '/sdcard/Download/',
    romExtensions: ['.z64', '.n64', '.v64', '.zip'],
    romDirectories: ['/sdcard/Download/'],
    folders: [
      {
        id: 'n64_roms',
        name: 'N64 ROMs',
        folderName: 'Download',
        targetPath: '/sdcard/Download/',
        required: true,
        acceptance: 'confirm',
        description: 'Your own N64 ROMs (.z64, .n64, .v64). Add the folder with Add ROMs in the app.'
      }
    ]
  },
  'mafia-vr': {
    slug: 'mafia-vr',
    packageName: 'io.github.thefamilia.quest',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Copy your installed Steam Mafia 1.2 folder, or one ZIP of it, to Download. Open Mafia VR, choose the ZIP or folder and wait for the import. Disc images and store installers are not supported.',
    sourceStoreName: 'Steam',
    targetPath: '/sdcard/Download/',
    folders: [{
      id: 'mafia_files', name: 'Mafia 1.2 game files', folderName: 'Download',
      targetPath: '/sdcard/Download/', required: true, acceptance: 'confirm',
      description: 'The installed Steam Mafia folder, or one ZIP of it. You pick it inside the app.'
    }]
  },
  'timesplitters-2-vr': {
    slug: 'timesplitters-2-vr',
    packageName: 'org.ts2vr.timesplitters2',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Put your USA Xbox TimeSplitters 2 disc image (.iso) or extracted folder in Download, then pick it in the app. The first start builds the game on the headset. The PAL release is not supported.',
    sourceStoreName: 'Other',
    targetPath: '/sdcard/Download/',
    folders: [{
      id: 'ts2_disc', name: 'TimeSplitters 2 disc (Xbox, USA)', folderName: 'Download',
      targetPath: '/sdcard/Download/', required: true, acceptance: 'confirm',
      description: 'Your USA Xbox .iso, or a folder with the files of the disc.'
    }]
  },
  'stalker-cop-vr': {
    slug: 'stalker-cop-vr',
    packageName: 'org.openxray',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Copy your complete Call of Pripyat 1.6.02 folder (classic edition, with fsgame.ltx, resources and levels) to Download, or let the launcher download it from your Steam or GOG library.',
    sourceStoreName: 'Steam',
    targetPath: '/sdcard/Download/',
    folders: [{
      id: 'stalker_cop_files', name: 'Call of Pripyat game folder', folderName: 'Download',
      targetPath: '/sdcard/Download/', required: true, acceptance: 'confirm',
      description: 'The full classic edition folder with fsgame.ltx, resources and levels, or downloaded by the launcher.'
    }]
  },
  'flatout-2-vr': {
    slug: 'flatout-2-vr',
    packageName: 'io.github.flatout2.quest',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Copy your FlatOut 2 folder or ZIP (Steam), or the GOG setup_flatout_2_1.0_(26697)-1.bin, to Download. Then pick it in the app and wait for the check.',
    sourceStoreName: 'Steam',
    targetPath: '/sdcard/Download/',
    folders: [{
      id: 'flatout2_files', name: 'FlatOut 2 game files', folderName: 'Download',
      targetPath: '/sdcard/Download/', required: true, acceptance: 'confirm',
      description: 'The Steam or GOG folder, a ZIP of the Steam folder, or the GOG .bin installer file.'
    }]
  },
  'miside-vr': {
    slug: 'miside-vr',
    packageName: 'com.miside.quest',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Open MitaXR, allow file access and sign in to the Steam account that owns MiSide; it downloads the files. Or run MitaXR Cache Builder on your PC and copy the whole mitaxr folder to the root of the headset storage.',
    sourceStoreName: 'Steam',
    targetPath: '/sdcard/mitaxr/',
    folders: [{
      id: 'miside_cache', name: 'MitaXR game cache', folderName: 'mitaxr',
      targetPath: '/sdcard/mitaxr/', required: true, acceptance: 'confirm',
      description: 'Downloaded by the app, or made by MitaXR Cache Builder on your PC (Data/Version.txt must exist).'
    }]
  },
  'star-wars-racer-n64-vr': {
    slug: 'star-wars-racer-n64-vr',
    packageName: 'net.gameordie.swe1rn64',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Copy your USA N64 cartridge file (.z64, .n64 or .v64) to Android/data/net.gameordie.swe1rn64/files/, or run Setup.bat from the Quest zip on Windows, which checks and copies it. If USB cannot list Android/data, confirm after you have copied the file.',
    sourceStoreName: 'Other',
    targetPath: '/sdcard/Android/data/net.gameordie.swe1rn64/files/',
    folders: [{
      id: 'swe1r_rom', name: 'Episode I: Racer cartridge file', folderName: 'files',
      targetPath: '/sdcard/Android/data/net.gameordie.swe1rn64/files/', required: true, acceptance: 'confirm',
      description: 'Your USA, first release .z64, .n64 or .v64 file.'
    }]
  },
  'battlefront-1-2-vr': {
    slug: 'battlefront-1-2-vr',
    packageName: 'com.bilko.openbfvr',
    installType: 'pc_builder_required',
    workflowType: 'pc_assets',
    pcToolName: 'Install-Battlefront-VR.bat (Windows)',
    criticalFiles: [],
    fileGuidance: 'On a Windows PC, put Install-Battlefront-VR.bat in a folder with your own copies of Star Wars Battlefront (2004) and Battlefront II (2005). It builds the game file (about 30 GB free, 15 to 30 minutes), installs the app and copies about 9 GB to the headset over USB.',
    sourceStoreName: 'Other'
  },
  'repo-vr': {
    slug: 'repo-vr',
    packageName: 'io.repoxr.quest',
    installType: 'pc_builder_required',
    workflowType: 'pc_assets',
    pcToolName: 'RepoQuestBuilder (Windows, Apple Silicon Mac)',
    criticalFiles: [],
    fileGuidance: 'RepoQuestBuilder on your computer finds your Steam copy of R.E.P.O. 0.5.4, builds the app from it and installs it over USB. It needs 16 GB of RAM, about 60 GB free and a free Unity account; the first build takes 1 to 5 hours.',
    sourceStoreName: 'Steam'
  },
  'peak-vr': {
    slug: 'peak-vr',
    packageName: 'io.peakvr.quest',
    installType: 'pc_builder_required',
    workflowType: 'pc_assets',
    pcToolName: 'PeakQuestBuilder (Windows, Apple Silicon Mac)',
    criticalFiles: [],
    fileGuidance: 'PeakQuestBuilder on your computer finds your Steam copy of PEAK 3.2.0, builds the app, converts the levels and installs everything over USB. It needs 16 GB of RAM, about 80 GB free, 16 GB on the headset and a free Unity account; the first build takes 2 to 5 hours or more.',
    sourceStoreName: 'Steam'
  },
  'lethal-company-vr': {
    slug: 'lethal-company-vr',
    packageName: 'io.lcvr.quest',
    installType: 'pc_builder_required',
    workflowType: 'pc_assets',
    pcToolName: 'LCQuestBuilder (Windows)',
    criticalFiles: [],
    fileGuidance: 'LCQuestBuilder on a Windows PC finds your Steam copy of Lethal Company, builds the app from it and installs it over USB. It needs 16 GB of RAM, about 60 GB free and a free Unity account; the first build takes one to a few hours.',
    sourceStoreName: 'Steam'
  },
  splatquest: {
    slug: 'splatquest',
    packageName: 'com.cpstest.splatquest',
    installType: 'pc_builder_required',
    workflowType: 'pc_assets',
    pcToolName: 'SplatQuest Builder (Windows, Linux, macOS)',
    criticalFiles: [],
    fileGuidance: 'The SplatQuest Builder on your computer checks your Splatoon dump (Europe, base game v16 and update 288), recompiles it and installs the launcher, the runtime and the game on the headset over USB.',
    sourceStoreName: 'Nintendo Wii U'
  },
  'mario-kart-arcade-gp-vr': {
    slug: 'mario-kart-arcade-gp-vr',
    packageName: 'io.github.opengp.quest',
    installType: 'pc_builder_required',
    workflowType: 'pc_assets',
    pcToolName: 'COMPILAR-APK.bat (Windows)',
    criticalFiles: [],
    fileGuidance: 'On a Windows PC, put your own Mario Kart Arcade GP / GP 2 disc images in the ISO folder of the release zip and run COMPILAR-APK.bat. It builds the APK; then copy your image to Android/data/io.github.opengp.quest/files/ISO/ or Download on the headset.',
    sourceStoreName: 'Other'
  },
  'wario-land-4-vr': {
    slug: 'wario-land-4-vr',
    packageName: 'com.wl4recomp.quest',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Put your Wario Land 4 (USA, Europe) GBA ROM on the headset, for example in Download, then select it on first launch. The app checks its SHA-1.',
    sourceStoreName: 'Other',
    targetPath: '/sdcard/Download/',
    folders: [{
      id: 'wario_land_4_rom', name: 'Wario Land 4 ROM', folderName: 'Download',
      targetPath: '/sdcard/Download/', required: true, acceptance: 'confirm',
      description: 'Wario Land 4 (USA, Europe) .gba ROM. Select it in the app; it checks the SHA-1.'
    }]
  },
  'silent-hill-vr': {
    slug: 'silent-hill-vr',
    packageName: 'com.sh1vr.quest',
    installType: 'apk_and_assets',
    workflowType: 'pc_assets',
    criticalFiles: [],
    fileGuidance: 'Your own Silent Hill (USA) PS1 disc, SLUS-00707, as Silent Hill (USA).bin and Silent Hill (USA).cue in /sdcard/SilentHillVR/gamedata/. Allow All files access on first launch.',
    sourceStoreName: 'Other',
    targetPath: '/sdcard/SilentHillVR/gamedata/',
    folders: [
      {
        id: 'silent_hill_disc',
        name: 'Silent Hill (USA) disc',
        folderName: 'gamedata',
        targetPath: '/sdcard/SilentHillVR/gamedata/',
        required: true,
        acceptance: 'expected',
        expectedFiles: ['Silent Hill (USA).cue', 'Silent Hill (USA).bin'],
        description: 'Silent Hill (USA).bin and Silent Hill (USA).cue (SLUS-00707).'
      }
    ]
  }
}

/** No catalog game uses the loose "any file in the folder" scan. Emulator ROMs use extension checks. */
export const LOOSE_FILE_CHECK_SLUGS = new Set<string>()

export function campaignPresenceIsAnyFile(slug: string): boolean {
  return LOOSE_FILE_CHECK_SLUGS.has(slug)
}

export class RemoteDirDeniedError extends Error {
  readonly path: string
  constructor(path: string) {
    super(`Permission denied listing ${path}`)
    this.name = 'RemoteDirDeniedError'
    this.path = path
  }
}

export function isRemoteDirDenied(err: unknown): boolean {
  if (err instanceof RemoteDirDeniedError) return true
  return err instanceof Error && err.name === 'RemoteDirDeniedError'
}

export function normalizeQuestPath(path: string | null | undefined): string {
  if (!path || path.startsWith('N/A')) return ''
  let clean = path.trim()
  if (!clean.startsWith('/')) {
    clean = '/' + clean
  }
  if (!clean.startsWith('/sdcard/')) {
    clean = '/sdcard' + clean
  }
  if (!clean.endsWith('/')) {
    clean = clean + '/'
  }
  return clean
}

export function resolveInstallType(port: any): InstallType {
  if (!port) return 'direct_apk'
  const config = PORT_PACKAGE_CONFIGS[port.slug]
  if (config) return config.installType

  const url = port.port_download_url || ''
  const isDirectApk = url.endsWith('.apk') || url.includes('github.com')
  const requiresAssets = Boolean(port.base_game_url)

  if (isDirectApk && !requiresAssets) return 'direct_apk'
  if (isDirectApk && requiresAssets) return 'apk_and_assets'
  return 'pc_builder_required'
}

const GTA_PC_BUILDER_BODY = 'Due to Rockstar Games copyright, the VR mod cannot be distributed as a pre-compiled APK. An automated PC installer merges the VR injector with your legally purchased Google Play APK and installs it to your Quest via USB.'

/**
 * What the "PC Builder Required" card says. The GTA ports keep the Rockstar
 * text (their fileGuidance is about folders); every other builder port uses
 * its own fileGuidance, so a Splatoon or BioShock card never talks about Rockstar.
 */
export function pcBuilderCardBody(slug: string | null | undefined): string {
  const cfg = slug ? PORT_PACKAGE_CONFIGS[slug] : undefined
  if (!cfg || slug === 'gta-sa-vr-quest' || slug === 'vice-city-vr-quest') return GTA_PC_BUILDER_BODY
  return cfg.fileGuidance || 'This port has no ready APK. A tool on your PC builds it from your own copy of the game and installs it on your Quest over USB.'
}

export function getPortConfig(slug: string): PortPackageConfig | undefined {
  return PORT_PACKAGE_CONFIGS[slug]
}

export function matchFolderRequirement(filePath: string, folderDef: PortFolderRequirement): boolean {
  const norm = filePath.toLowerCase()
  if (folderDef.expectedFiles && folderDef.expectedFiles.length > 0) {
    return folderDef.expectedFiles.some(f => norm.endsWith(f.toLowerCase()))
  }
  if (folderDef.fileExtensionPattern) {
    try {
      const reg = new RegExp(folderDef.fileExtensionPattern, 'i')
      return reg.test(filePath)
    } catch {
      return false
    }
  }
  return true
}

export function folderAcceptance(folder: PortFolderRequirement): FolderAcceptance {
  if (folder.acceptance) return folder.acceptance
  if (folder.expectedFiles && folder.expectedFiles.length > 0 && folder.fileExtensionPattern) return 'expected'
  if (folder.expectedFiles && folder.expectedFiles.length > 0) return 'expected'
  if (folder.fileExtensionPattern) return 'expected'
  return 'any-file'
}

function trailingSlash(path: string): string {
  const trimmed = path.trim()
  if (!trimmed) return trimmed
  return trimmed.endsWith('/') ? trimmed : `${trimmed}/`
}

/** Primary path, declared alternates, and the /sdcard ↔ /storage/emulated/0 alias. */
export function folderCandidatePaths(folder: PortFolderRequirement): string[] {
  const raw = [folder.targetPath, ...(folder.altPaths || [])]
  const out: string[] = []
  for (const path of raw) {
    const norm = trailingSlash(path)
    if (!norm) continue
    out.push(norm)
    out.push(norm.toLowerCase())
    if (norm.startsWith('/sdcard/')) {
      out.push(`/storage/emulated/0/${norm.slice('/sdcard/'.length)}`)
    } else if (norm.startsWith('/storage/emulated/0/')) {
      out.push(`/sdcard/${norm.slice('/storage/emulated/0/'.length)}`)
    }
  }
  return Array.from(new Set(out))
}

export function firstDistinctAltPath(folder: PortFolderRequirement): string | null {
  const target = trailingSlash(folder.targetPath).toLowerCase()
  for (const alt of folder.altPaths || []) {
    const norm = trailingSlash(alt)
    if (norm.toLowerCase() !== target) return norm
  }
  const primary = trailingSlash(folder.targetPath)
  if (primary.startsWith('/sdcard/')) {
    return `/storage/emulated/0/${primary.slice('/sdcard/'.length)}`
  }
  return null
}

function evaluateListing(folder: PortFolderRequirement, files: string[]): { ok: boolean; missing: string[] } {
  const acceptance = folderAcceptance(folder)
  if (acceptance === 'confirm') return { ok: false, missing: [] }
  const names = files.map(file => file.toLowerCase())
  const expected = folder.expectedFiles || []
  const missing = expected.filter(exp => !names.includes(exp.toLowerCase()))
  let patternHit = false
  if (folder.fileExtensionPattern) {
    try {
      const reg = new RegExp(folder.fileExtensionPattern, 'i')
      patternHit = files.some(file => reg.test(file))
    } catch {
      patternHit = false
    }
  }
  if (acceptance === 'expected-or-extension') {
    if (expected.length > 0 && missing.length === 0) return { ok: true, missing: [] }
    if (patternHit) return { ok: true, missing: [] }
    return { ok: false, missing }
  }
  if (expected.length > 0) return { ok: missing.length === 0, missing }
  if (folder.fileExtensionPattern) return { ok: patternHit, missing: [] }
  return { ok: files.length > 0, missing: [] }
}

export async function verifyFolderOnQuest(
  folderDef: PortFolderRequirement,
  listRemoteDirFn: (path: string) => Promise<string[]>
): Promise<FolderCheckResult> {
  const acceptance = folderAcceptance(folderDef)
  let resolvedFiles: string[] = []
  let resolvedPath = folderDef.targetPath
  let resolvedStatus: FolderCheckResult['status'] = 'missing'
  let missingFiles: string[] = []
  let listingDenied = false
  let foundReady = false

  for (const testPath of folderCandidatePaths(folderDef)) {
    try {
      const files = await listRemoteDirFn(testPath)
      if (!files || files.length === 0) continue
      const verdict = evaluateListing(folderDef, files)
      if (verdict.ok) {
        resolvedPath = testPath
        resolvedFiles = files
        resolvedStatus = 'ready'
        missingFiles = []
        foundReady = true
        break
      }
      if (resolvedStatus !== 'incomplete') {
        resolvedPath = testPath
        resolvedFiles = files
        resolvedStatus = 'incomplete'
        missingFiles = verdict.missing
      }
    } catch (err) {
      if (isRemoteDirDenied(err)) listingDenied = true
    }
  }

  if (!foundReady && listingDenied && resolvedStatus === 'missing') {
    resolvedStatus = 'unreadable'
  }

  const needsUserConfirm = acceptance === 'confirm' || (!foundReady && listingDenied)
  return {
    folderDef,
    status: foundReady ? 'ready' : resolvedStatus,
    detectedPath: resolvedPath,
    filesFound: resolvedFiles,
    missingExpectedFiles: foundReady ? [] : missingFiles,
    listingDenied,
    needsUserConfirm
  }
}

export async function verifyPortFoldersOnQuest(
  slug: string,
  listRemoteDirFn: (path: string) => Promise<string[]>
): Promise<{ folders: FolderCheckResult[]; isOverallReady: boolean }> {
  const cfg = PORT_PACKAGE_CONFIGS[slug]
  if (!cfg?.folders || cfg.folders.length === 0) {
    return { folders: [], isOverallReady: false }
  }

  const results: FolderCheckResult[] = []
  for (const folderDef of cfg.folders) {
    results.push(await verifyFolderOnQuest(folderDef, listRemoteDirFn))
  }

  const isOverallReady = results.filter(r => r.folderDef.required).every(r => r.status === 'ready')
  return { folders: results, isOverallReady }
}

export interface CampaignLocation {
  id: string
  fullPath: string
  folder: string
}

export function foldersForCampaign(slug: string, campaign: CampaignLocation): PortFolderRequirement[] {
  const folders = PORT_PACKAGE_CONFIGS[slug]?.folders || []
  const tagged = folders.filter(folder => folder.campaignId === campaign.id)
  if (tagged.length) return tagged
  const campaignPath = trailingSlash(campaign.fullPath).toLowerCase()
  const exact = folders.filter(folder => !folder.campaignId && trailingSlash(folder.targetPath).toLowerCase() === campaignPath)
  if (exact.length) return exact
  const nested = folders.filter(folder => !folder.campaignId && trailingSlash(folder.targetPath).toLowerCase().startsWith(campaignPath))
  if (nested.length) {
    const required = nested.filter(folder => folder.required)
    return required.length ? required : nested
  }
  const byName = folders.filter(folder => !folder.campaignId && folder.folderName.toLowerCase() === campaign.folder.toLowerCase())
  if (byName.length) return byName
  return folders.filter(folder => folder.required)
}

export interface CampaignFileAssessment {
  exists: boolean
  matchedPath: string
  files: string[]
  confirmReason: 'unreadable' | 'unproven' | null
}

export async function assessCampaignOnQuest(
  slug: string,
  campaign: CampaignLocation,
  listRemoteDirFn: (path: string) => Promise<string[]>
): Promise<CampaignFileAssessment> {
  const folders = foldersForCampaign(slug, campaign)
  if (folders.length === 0) {
    return { exists: false, matchedPath: campaign.fullPath, files: [], confirmReason: null }
  }
  const checks = []
  for (const folder of folders) checks.push(await verifyFolderOnQuest(folder, listRemoteDirFn))
  const exists = checks.every(check => check.status === 'ready')
  const withFiles = checks.find(check => check.filesFound.length > 0)
  const chosen = checks.find(check => check.status === 'ready') || withFiles || checks[0]
  let confirmReason: CampaignFileAssessment['confirmReason'] = null
  if (!exists) {
    if (checks.some(check => folderAcceptance(check.folderDef) === 'confirm')) confirmReason = 'unproven'
    else if (checks.some(check => check.needsUserConfirm)) confirmReason = 'unreadable'
  }
  const matchedPath = checks.length > 1 && exists
    ? campaign.fullPath
    : (chosen?.detectedPath || campaign.fullPath)
  return {
    exists,
    matchedPath,
    files: exists ? checks.flatMap(check => check.filesFound) : (withFiles?.filesFound || []),
    confirmReason
  }
}

export interface WorkflowBadgeInfo {
  label: string
  icon: string
  color: 'emerald' | 'blue' | 'amber' | 'indigo' | 'purple'
  badgeClass: string
  description: string
}

export function getWorkflowBadgeInfo(workflow: PortWorkflowType): WorkflowBadgeInfo {
  switch (workflow) {
    case 'direct':
      return {
        label: 'Direct Sideload',
        icon: '⚡',
        color: 'emerald',
        badgeClass: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
        description: 'Standalone port. Install APK and play directly without PC files.'
      }
    case 'obb_extractor':
      return {
        label: 'OBB Extractor',
        icon: '📦',
        color: 'amber',
        badgeClass: 'bg-amber-500/10 text-amber-300 border-amber-500/30',
        description: 'Extracts Android OBB textures & audio directly to Quest in-browser.'
      }
    case 'smart_converter':
      return {
        label: 'Console Decomp',
        icon: '⚙️',
        color: 'amber',
        badgeClass: 'bg-amber-500/10 text-amber-300 border-amber-500/30',
        description: 'Requires architecture conversion or decomp asset extraction from original console media.'
      }
    case 'emulator_roms':
      return {
        label: 'Emulator & ROMs',
        icon: '🕹️',
        color: 'indigo',
        badgeClass: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30',
        description: 'Standalone VR emulator. Manage, scan, and transfer your game ROMs.'
      }
    default:
      return {
        label: 'Steam / PC Files',
        icon: '📁',
        color: 'blue',
        badgeClass: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
        description: 'Copy your original game files to the headset.'
      }
  }
}

export function portRequiresExternalFiles(cfg?: PortPackageConfig | null): boolean {
  if (!cfg) return true
  const workflow = cfg.workflowType
  if (workflow && workflow !== 'direct') return true
  if (cfg.installType !== 'direct_apk') return true
  if (cfg.criticalFiles && cfg.criticalFiles.length > 0) return true
  if (cfg.romDirectories && cfg.romDirectories.length > 0) return true
  if (cfg.romExtensions && cfg.romExtensions.length > 0) return true
  if (cfg.folders && cfg.folders.some(folder => folder.required)) return true
  return false
}

/** True only when the APK itself is enough to play — no PC dump, ROM, or data folder. */
export function isSelfContainedSideload(cfg?: PortPackageConfig | null): boolean {
  if (!cfg) return false
  return cfg.installType === 'direct_apk' && cfg.workflowType === 'direct' && !portRequiresExternalFiles(cfg)
}

export function resolveWorkflowType(target: any, category?: string): PortWorkflowType {
  if (!target) return 'pc_assets'

  const slug = target.slug || ''
  const mapped = PORT_PACKAGE_CONFIGS[slug]
  if (mapped?.workflowType) return mapped.workflowType
  if (target.workflowType) return target.workflowType
  if (target.install_workflow) return target.install_workflow

  const cat = category || target.category || ''
  if (cat === 'emulator' || slug === 'citravr' || slug === 'ppsspp-vr' || slug === 'primedgun' || slug === 'gran-turismo-2-vr' || slug === 'road-rash-jailbreak-vr' || slug === 'astroquest') {
    return 'emulator_roms'
  }
  if (slug.includes('gta') || slug.includes('vice-city')) {
    return 'obb_extractor'
  }
  if (slug === 'galaxyquest' || slug === 'goldeneye-vr' || slug === 'perfect-dark-vr' || slug === 'simpsonshitrun' || slug === 'time-crisis-vr') {
    return 'smart_converter'
  }
  if (target.installType === 'direct_apk' || slug === 'questcraft' || slug === 'iron-lung-vr') {
    return 'direct'
  }
  return 'pc_assets'
}

/** True when `root` is a whole segment of the package id, not a prefix of a longer name. */
export function packageIdHasRoot(packageName: string, root: string): boolean {
  const pkg = packageName.toLowerCase()
  const needle = root.toLowerCase()
  if (!needle) return false
  let from = 0
  while (from <= pkg.length - needle.length) {
    const at = pkg.indexOf(needle, from)
    if (at < 0) return false
    const before = at === 0 ? '.' : pkg[at - 1]!
    const after = pkg[at + needle.length] || '.'
    if (!/[a-z0-9]/.test(before) && !/[a-z0-9]/.test(after)) return true
    from = at + 1
  }
  return false
}

/** True when this id is the package or an alt package of a different catalog port. */
function exactPackageOfOtherPort(slug: string, packageName: string): boolean {
  const name = packageName.trim().toLowerCase()
  if (!name) return false
  for (const [other, otherCfg] of Object.entries(PORT_PACKAGE_CONFIGS)) {
    if (other === slug) continue
    if (otherCfg.packageName.toLowerCase() === name) return true
    if (otherCfg.altPackages?.some(alt => alt.toLowerCase() === name)) return true
  }
  return false
}

/** Package id on the headset for this port, including alt ids and the same fuzzy match as the catalog. */
export function installedPackageOnQuest(slug: string, installedPackages: string[]): string | null {
  if (!slug || !installedPackages || installedPackages.length === 0) return null
  const cleaned = installedPackages.map(p => (p || '').trim()).filter(Boolean)
  const lower = cleaned.map(p => p.toLowerCase())
  const cfg = PORT_PACKAGE_CONFIGS[slug]
  if (cfg?.packageName) {
    const idx = lower.indexOf(cfg.packageName.toLowerCase())
    if (idx >= 0) return cleaned[idx]!
  }
  if (cfg?.altPackages) {
    for (const alt of cfg.altPackages) {
      const idx = lower.indexOf(alt.toLowerCase())
      if (idx >= 0) return cleaned[idx]!
    }
  }
  // A related build (com.halo.decomp vs com.halo.decomp.vr). The root has to
  // end on a dot, so org.timecrisis.quest does not match org.timecrisis2.arcadevr.
  // Skip an id that already belongs to another port. com.flycast.emulator.vr
  // would otherwise treat com.flycast.emulator.wheeler18 as the same app.
  if (cfg?.packageName) {
    const pkgRoot = cfg.packageName.toLowerCase().replace(/^(com|org|net|mod|su)\./, '').replace(/\.(vr|quest|xr)$/, '')
    if (pkgRoot.length >= 4) {
      const idx = lower.findIndex(p => !exactPackageOfOtherPort(slug, p) && packageIdHasRoot(p, pkgRoot))
      if (idx >= 0) return cleaned[idx]!
    }
  }

  const cleanSlug = slug.toLowerCase().replace(/[^a-z0-9]/g, '')
  if (cleanSlug.length < 3) return null
  const idx = lower.findIndex(pkg => {
    const cleanPkg = pkg.replace(/[^a-z0-9]/g, '')
    return cleanPkg.includes(cleanSlug) || cleanSlug.includes(cleanPkg)
  })
  return idx >= 0 ? cleaned[idx]! : null
}

export function isPortInstalledOnQuest(slug: string, installedPackages: string[]): boolean {
  return installedPackageOnQuest(slug, installedPackages) !== null
}

