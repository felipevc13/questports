import { prefixMediaBase, withCoverVersion } from './coverUrl'

/**
 * Video Preview Timestamps configuration for QuestPorts.
 * 
 * Specify the exact gameplay highlight frames to play when hovering a card:
 * - Format: 'M:SS' (e.g. '1:05', '0:42', '2:15') or raw seconds (e.g. 65, 42, 135)
 * - The video will loop smoothly across the chosen start and end frames.
 */

export interface PreviewConfig {
  start: string | number
  end?: string | number
}

/**
 * Converts '1:05' or 65 into numeric seconds
 */
export function parseSeconds(val: string | number | undefined | null, fallback = 15): number {
  if (val === undefined || val === null) return fallback
  if (typeof val === 'number') return val
  const str = val.toString().trim()
  const parts = str.split(':')
  if (parts.length === 2 && parts[0] && parts[1]) {
    const mins = parseInt(parts[0], 10) || 0
    const secs = parseInt(parts[1], 10) || 0
    return mins * 60 + secs
  }
  return parseInt(str, 10) || fallback
}

/**
 * List of port slugs that have verified local MP4 preview clips available in /previews/
 */
export const AVAILABLE_VIDEO_PREVIEWS: string[] = [
  '0ad-vr',
  'wario-land-4-vr',
  'forza-horizon-vr',
  'gran-turismo-4-vr',
  'crash-bandicoot-launcher',
  'warzone-2100-vr',
  'no-gravity-vr',
  'rage-racer-vr',
  'age-of-joy',
  'bioshock-infinite-quest',
  'futurama-quest',
  'silent-hill-vr',
  'silent-hill-3-vr',
  'scp-containment-breach-vr',
  'warioware-twisted-vr',
  'bully-vr',
  'vtmb-resource-vr',
  'm64plus-quest',
  '18-wheeler-vr',
  'mafia-vr',
  'timesplitters-2-vr',
  'stalker-cop-vr',
  'flatout-2-vr',
  'miside-vr',
  'star-wars-racer-n64-vr',
  'battlefront-1-2-vr',
  'repo-vr',
  'peak-vr',
  'lethal-company-vr',
  'splatquest',
  'mario-kart-arcade-gp-vr',
  'black-vr',
  'borderlands-2-vr-standalone',
  'mareshine-quest',
  'redriver-vr-enhanced',
  'timesplitters-future-perfect-vr',
  'surgeon-simulator-vr',
  'ridge-racer-v-vr',
  'jak-and-daxter-vr',
  'arx-libertatis-vr',
  'astroquest',
  'avp-vr',
  'beefraiderxr',
  'bomberman-hero-vr',
  'bugdom-2-vr',
  'bugdom-vr',
  'citravr',
  'confidential-mission-vr',
  'crazy-taxi-vr',
  'crisis-zone-vr',
  'csvr',
  'ctr-turbocharged-vr',
  'daytona-usa-vr',
  'death-crimson-ox-vr',
  'dirt-dash-vr',
  'doom3quest',
  'dolphinxr',
  'f-zero-x-vr',
  'galaxyquest',
  'generals-zero-hour-xr',
  'goldeneye-vr',
  'gran-turismo-2-vr',
  'gta-sa-vr-quest',
  'halocequest',
  'harry-potter-vr',
  'hexen2vr',
  'homeworld-unbound',
  'hotd-vr',
  'hotd2-vr',
  'iron-lung-vr',
  'jkxr',
  'jurassic-park-arcade-vr',
  'lambda1vr',
  'lunacid-vr',
  'lupin-the-third-vr',
  'majoras-mask-vr',
  'mario-party-4-partyboard',
  'max-payne-vr',
  'metal-gear-solid-vr',
  'mok-vr',
  'ninja-assault-vr',
  'nolf-vr',
  'nfsu-vr',
  'nfsu2-vr',
  'ocarina-of-time-vr',
  'opencmr2-vr',
  'openmw-vr',
  'openxwa-vr',
  'perfect-dark-vr',
  'ppsspp-vr',
  'preyvr',
  'primedgun',
  'quake2quest',
  'quake3quest',
  'quakequest',
  'qualyx',
  'questcarnage',
  'questcraft',
  'questzdoom',
  'rave-racer-vr',
  'razexr',
  'red-dead-redemption-vr',
  'road-rash-jailbreak-vr',
  'rtcwquest',
  'sclerosis-vr',
  'sega-rally-vr',
  'silent-scope-vr',
  'simpsonshitrun',
  'sin-and-punishment-vr',
  'sm64-coop-dx-vr',
  'smash-remix-vr',
  'sourcevr',
  'starfox-enhanced-vr',
  'strikers-quest-mr',
  'survivor2-code-veronica-vr',
  'time-crisis-2-vr',
  'time-crisis-vr',
  'twilight-princess-vr',
  'umbrella-chronicles-vr',
  'unreal-gold-vr',
  'ut99-vr-quest',
  'vice-city-vr-quest',
  'victory-heat-rally-vr',
  'virtua-cop-vr',
  'virtuatennis3-vr',
  'wakerquest',
  'wave-race-64-vr',
  'wiicompiled-vr-plus',
  'winlatorxr',
  'wipeout-rewrite-vr',
  'xelee',
  'xrkart-64',
  'animal-crossing-vr',
  'behind-enemy-lines-vr',
  'carnevil-vr',
  'daggerfall-unity-vr',
  'descent-1-2-vr',
  'descent-3-vr',
  'ghost-squad-evolution-vr',
  'gothic2-vr',
  'gran-turismo-3-vr',
  'gunblade-ny-vr',
  'hotd4-vr',
  'magic-carpet-vr',
  'mega-man-64-vr',
  'mystical-ninja-vr',
  'opentie-vr',
  'questsam',
  'rail-chase-2-vr',
  'teraburst-vr',
  'virtua-cop-2-vr',
  'wwf-no-mercy-vr',
  'forsaken-vr',
  'hotd4-special-vr',
  'lets-go-jungle-vr',
  'nfl-blitz-2000-vr',
  'ratchet-and-clank-vr',
  'armsx2-3d',
  'openmohaa-vr',
  'starship-vr',
  'vpinball-vr',
  'openxvt-vr',
  'openxw-vr',
  'supertuxkart-vr',
  'xwing-revival-vr',
  'freespace2-vr',
  're-code-veronica-x-vr',
  'rvgl-vr',
  'wing-commander-2-vr',
  'wing-commander-vr',
  'outlaws-vr',
  'pikmin-2-vr',
  'pikmin-vr',
  'star-wars-arcade-vr',
  'ultima-4-vr',
  'wipeout-pure-vr',
  'wc-saga-vr',
  'fotg-vr',
  'openarena-vr',
  'urbanterror-vr',
  'scud-race-vr',
  'south-park-vr',
  'metroid-prime-2-vr',
  'xonotic-vr',
  'strikers-charged-vr',
  'lba2-vr'
]

// An MP4 preview never starts from hover or focus. Every request for a clip goes through the
// media Worker and counts against the free Cloudflare quota, so it starts only from a Preview button.

/**
 * MP4 previews stay off this origin unless a media base is set.
 * An empty base is the off switch: cards keep the cover, detail pages use YouTube.
 */
export function localVideoPreviewsEnabled(mediaBase: string | null | undefined): boolean {
  return Boolean(String(mediaBase ?? '').trim())
}

/**
 * External MP4 URL, or null while previews are disabled.
 * Relative `/previews/...` files are prefixed with the media base and never served from this site.
 */
export function previewMp4Url(input: {
  slug?: string | null
  videoPreviewUrl?: string | null
  mediaBase?: string | null
}): string | null {
  const base = String(input.mediaBase ?? '').trim()
  if (!localVideoPreviewsEnabled(base)) return null
  const custom = input.videoPreviewUrl?.trim()
  if (custom) {
    if (/^https?:\/\//i.test(custom)) return custom
    const path = custom.startsWith('/') ? custom : `/${custom}`
    return prefixMediaBase(withCoverVersion(path), base)
  }
  const slug = input.slug?.trim()
  if (slug && AVAILABLE_VIDEO_PREVIEWS.includes(slug)) {
    return prefixMediaBase(withCoverVersion(`/previews/${slug}.mp4`), base)
  }
  return null
}

/** Click-to-play YouTube poster. The iframe is created only after the click. */
export function youtubePosterUrl(videoId: string): string {
  return `https://i.ytimg.com/vi/${encodeURIComponent(videoId)}/hqdefault.jpg`
}

export function youtubePreviewEmbed(
  videoId: string,
  start?: number | null,
  end?: number | null
): string {
  const params = new URLSearchParams({
    autoplay: '1',
    rel: '0',
    playsinline: '1'
  })
  if (typeof start === 'number' && Number.isFinite(start) && start > 0) {
    params.set('start', String(Math.floor(start)))
  }
  if (typeof end === 'number' && Number.isFinite(end) && end > 0) {
    params.set('end', String(Math.floor(end)))
  }
  return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?${params}`
}

export function youtubeClipForPort(input: {
  slug?: string | null
  youtubeId?: string | null
  start?: number | null
  end?: number | null
}): { id: string; start: number | null; end: number | null; embed: string; poster: string } | null {
  const id = input.youtubeId?.trim()
  if (!id) return null
  const config = GAME_VIDEO_PREVIEWS[id] || (input.slug ? GAME_VIDEO_PREVIEWS[input.slug] : undefined)
  const start = input.start != null ? input.start : config ? parseSeconds(config.start, 0) : null
  const end = input.end != null ? input.end : config?.end != null ? parseSeconds(config.end, 0) : null
  return {
    id,
    start,
    end,
    embed: youtubePreviewEmbed(id, start, end),
    poster: youtubePosterUrl(id)
  }
}

/**
 * Checks if a port has any video preview capability (local MP4 or custom video_preview_url)
 */
export function hasVideoPreview(slug: string, videoUrl?: string | null): boolean {
  if (videoUrl && videoUrl.trim()) return true
  if (AVAILABLE_VIDEO_PREVIEWS.includes(slug)) return true
  return false
}

/**
 * Manual Timestamps Registry (indexed by port slug or youtube video id)
 * Edit timestamps here freely (e.g., start: '1:05', end: '1:12')
 * A port with a youtube_video_id that is missing here plays its whole video
 * from 0:00 on the detail page. The hover MP4 is a separate local file and is
 * not affected either way.
 */
export const GAME_VIDEO_PREVIEWS: Record<string, PreviewConfig> = {
  // GoldenEye VR (007)
  'goldeneye-vr': { start: '1:50', end: '2:50' },
  'Nmlq5QxnVuM': { start: '1:50', end: '2:50' },

  // Return to Castle Wolfenstein
  'rtcwquest': { start: '0:16', end: '0:23' },
  'IWM7vi_OP6E': { start: '0:16', end: '0:23' },

  // Half-Life 1 (Lambda1VR)
  'lambda1vr': { start: '0:40', end: '1:40' },
  '-Fa1ce9x88Y': { start: '0:40', end: '1:40' },

  // Doom 3 VR
  'doom3quest': { start: '0:39', end: '1:39' },
  'y2y9C0E2kPk': { start: '0:39', end: '1:39' },

  // Super Mario Galaxy (GalaxyQuest)
  'galaxyquest': { start: '0:20', end: '1:54' },
  'UnYhCfbw_bc': { start: '0:20', end: '1:54' },

  // Metroid Prime (PrimedGun)
  'primedgun': { start: '3:30', end: '4:30' },
  'd_xUXZURdzM': { start: '3:30', end: '4:30' },

  // Time Crisis VR
  'time-crisis-vr': { start: '7:30', end: '8:30' },
  'PGUc8b3VIu0': { start: '7:30', end: '8:30' },

  // Half-Life: Alyx (Qualyx)
  'qualyx': { start: '3:40', end: '4:40' },
  'JHW-FMm_c7c': { start: '3:40', end: '4:40' },

  // ASTRO BOT (AstroQuest)
  'astroquest': { start: '4:14', end: '5:14' },
  '1FXer9AHf68': { start: '4:14', end: '5:14' },

  // Road Rash: Jailbreak VR
  'road-rash-jailbreak-vr': { start: '0:10', end: '0:17' },
  'f01aGgd6Uzs': { start: '0:10', end: '0:17' },

  // Star Wars: Jedi Outcast (JKXR)
  'jkxr': { start: '0:25', end: '0:32' },
  'ToM-wz3v-NU': { start: '0:25', end: '0:32' },

  // Quake 1 VR (QuakeQuest)
  'quakequest': { start: '0:18', end: '0:58' },
  'A42X55BKF6Q': { start: '0:18', end: '0:58' },

  // Quake 2 VR
  'quake2quest': { start: '0:50', end: '1:50' },
  'qByCUtT6WG0': { start: '0:50', end: '1:50' },

  // Tomb Raider (Beef Raider XR)
  'beefraiderxr': { start: '0:15', end: '0:22' },
  'aTtOlcLPbCs': { start: '0:15', end: '0:22' },

  // Prey VR
  'preyvr': { start: '0:30', end: '0:37' },
  'e8KZmDCdPb4': { start: '0:30', end: '0:37' },

  // QuestZDoom
  'questzdoom': { start: '0:12', end: '0:19' },
  'OoNCvmUxUFE': { start: '0:12', end: '0:19' },

  // Counter-Strike VR (CSVR)
  'csvr': { start: '0:15', end: '0:22' },
  '5ivdcCWly54': { start: '0:15', end: '0:22' },

  // The Simpsons: Hit & Run VR
  'simpsonshitrun': { start: '13:57', end: '14:57' },
  'UQJZKjkRzyI': { start: '13:57', end: '14:57' },

  // Halo CE VR
  'halocequest': { start: '6:07', end: '7:00' },
  'mFSmPcHQpLM': { start: '6:07', end: '7:00' },

  // GTA San Andreas VR
  'gta-sa-vr-quest': { start: '4:00', end: '5:00' },
  '9NAW-5CKdFc': { start: '4:00', end: '5:00' },

  // Carmageddon VR (QuestCarNage)
  'questcarnage': { start: '12:22', end: '13:22' },
  'wdP-DzNOv5U': { start: '12:22', end: '13:22' },

  // Harry Potter VR
  'harry-potter-vr': { start: '2:14', end: '3:14' },
  'sJILoIKG9Mo': { start: '2:14', end: '3:14' },

  // Perfect Dark VR
  'perfect-dark-vr': { start: '4:14', end: '5:14' },
  'AbqMNh09U04': { start: '4:14', end: '5:14' },

  // QuestCraft (Minecraft: Java Edition)
  'questcraft': { start: '1:20', end: '2:05' },
  'PomiV1iyTp8': { start: '1:20', end: '2:05' },

  // RazeXR (Duke Nukem 3D, Blood, Shadow Warrior)
  'razexr': { start: '0:38', end: '1:38' },
  'BYz7r7q65sk': { start: '0:38', end: '1:38' },

  // Hexen II VR
  'hexen2vr': { start: '0:17', end: '1:17' },
  'wKyfjeuv46o': { start: '0:17', end: '1:17' },

  // Unreal Tournament '99 VR (UT99 Quest)
  'ut99-vr-quest': { start: '3:48', end: '4:20' },
  'DnLHVDp9o0Q': { start: '3:48', end: '4:20' },

  // Aliens Versus Predator VR (middle 1 minute of the video)
  'avp-vr': { start: '1:25', end: '2:25' },
  'IxnrIYhSEMs': { start: '1:25', end: '2:25' },

  // No One Lives ForeVR (ReLith / NOLF)
  'nolf-vr': { start: '5:00', end: '6:00' },
  '6NsGBkCp9ro': { start: '5:00', end: '6:00' },

  // Sclerosis (Amnesia: The Dark Descent VR remake)
  'sclerosis-vr': { start: '36:20', end: '37:20' },
  'UpTDQZr0TWw': { start: '36:20', end: '37:20' },

  // Port0r: Rally VR (Sega Rally Championship)
  'sega-rally-vr': { start: '0:11', end: '1:11' },
  'FqwEK0hJ_Yc': { start: '0:11', end: '1:11' },

  // Star Fox Enhanced (Quest 3 VR build)
  'starfox-enhanced-vr': { start: '2:00', end: '3:00' },
  'UAPKVEGoMvo': { start: '2:00', end: '3:00' },

  // Unreal Gold VR
  'unreal-gold-vr': { start: '6:40', end: '7:40' },
  'ClQXAt0FhUo': { start: '6:40', end: '7:40' },

  // Homeworld: Unbound
  'homeworld-unbound': { start: '4:40', end: '5:40' },
  'rhCOSpSf-NQ': { start: '4:40', end: '5:40' },

  // Quest 3: OOT (Ocarina of Time VR)
  'ocarina-of-time-vr': { start: '1:30', end: '2:30' },
  'fzhbhrotI1Q': { start: '1:30', end: '2:30' },

  // XRKart 64 (Mario Kart 64 VR)
  'xrkart-64': { start: '1:00', end: '2:00' },
  '30bVFznHI3M': { start: '1:00', end: '2:00' },

  // Wiicompiled VR PLUS (Mario Kart Wii VR)
  'wiicompiled-vr-plus': { start: '0:10', end: '1:00' },
  'DnO2lIeBW2g': { start: '0:10', end: '1:00' },

  // TPVR (Zelda: Twilight Princess VR). The source clip opens on a white frame, so the window starts 5s later.
  'twilight-princess-vr': { start: '2:22', end: '3:22' },
  '1OZPe0AD2Zs': { start: '2:22', end: '3:22' },

  // Majora's Mask VR (2Ship2Harkinian VR)
  'majoras-mask-vr': { start: '5:47', end: '6:47' },
  'ZRu6Zk5BnFY': { start: '5:47', end: '6:47' },

  // Generals: Zero Hour XR (C&C Generals Zero Hour)
  'generals-zero-hour-xr': { start: '3:58', end: '4:58' },
  'BYddTICZH9g': { start: '3:58', end: '4:58' },

  // SM64 Co-Op DX VR Standalone
  'sm64-coop-dx-vr': { start: '0:12', end: '1:12' },
  'nmeVViFqVG8': { start: '0:12', end: '1:12' },

  // F-Zero X VR (Quest 3 standalone)
  'f-zero-x-vr': { start: '1:00', end: '2:00' },
  '0dr4OSkLeM4': { start: '1:00', end: '2:00' },

  // Quake3Quest (Quake III Arena VR)
  'quake3quest': { start: '0:05', end: '1:05' },
  'Q-MR6AVNu3E': { start: '0:05', end: '1:05' },

  // The House of the Dead 2 VR
  'hotd2-vr': { start: '3:20', end: '4:20' },
  'KeQKP9u1PiA': { start: '3:20', end: '4:20' },

  // Time Crisis II VR
  'time-crisis-2-vr': { start: '4:31', end: '4:46' },
  'sM7IEWgDu8k': { start: '4:31', end: '4:46' },

  // DolphinXR (Dolphin VR ReduX)
  'dolphinxr': { start: '1:52', end: '2:07' },
  'pg3Yhtj_db0': { start: '1:52', end: '2:07' },

  // AGE of Joy (VR Arcade Gallery)
  'age-of-joy': { start: '6:36', end: '6:51' },
  '972PIs04MF4': { start: '6:36', end: '6:51' },

  // Victory Heat Rally VR
  'victory-heat-rally-vr': { start: '0:26', end: '0:41' },
  'CRP1pSUZCEU': { start: '0:26', end: '0:41' },

  // Wipeout Rewrite VR
  'wipeout-rewrite-vr': { start: '4:00', end: '4:15' },
  'AEBOyDJPsjQ': { start: '4:00', end: '4:15' },

  // OpenCMR2 VR (Colin McRae Rally 2.0)
  'opencmr2-vr': { start: '1:30', end: '1:45' },
  'is6Sk_i0mbE': { start: '1:30', end: '1:45' },

  // Virtua Cop VR
  'virtua-cop-vr': { start: '0:22', end: '0:37' },
  '1qCQorbbdPc': { start: '0:22', end: '0:37' },

  // Strikers Quest MR (Super Mario Strikers)
  'strikers-quest-mr': { start: '7:00', end: '7:15' },
  'ZklIJja40Io': { start: '7:00', end: '7:15' },

  // Crazy Taxi VR
  'crazy-taxi-vr': { start: '1:20', end: '1:35' },
  '53FEb8eGrSo': { start: '1:20', end: '1:35' },

  // Confidential Mission VR
  'confidential-mission-vr': { start: '1:00', end: '1:15' },
  'be8uaCACx1Q': { start: '1:00', end: '1:15' },

  // Lupin the Third VR
  'lupin-the-third-vr': { start: '1:30', end: '1:45' },
  'IBmXZJmbUVA': { start: '1:30', end: '1:45' },

  // Ninja Assault VR
  'ninja-assault-vr': { start: '1:40', end: '1:55' },
  'Go4myYryHog': { start: '1:40', end: '1:55' },

  // Death Crimson OX VR
  'death-crimson-ox-vr': { start: '1:45', end: '2:00' },
  '4LIxgS_KOZI': { start: '1:45', end: '2:00' },

  // Survivor 2 - Code: Veronica VR
  'survivor2-code-veronica-vr': { start: '1:10', end: '1:25' },
  'HucHP0u5UQk': { start: '1:10', end: '1:25' },

  // The Maze of the Kings VR
  'mok-vr': { start: '1:20', end: '1:35' },
  'En2PYkAvBCo': { start: '1:20', end: '1:35' },

  // WakerQuest (The Legend of Zelda: The Wind Waker VR)
  'wakerquest': { start: '0:45', end: '1:00' },
  '_Y2C9td1agc': { start: '0:45', end: '1:00' },








  // behind-enemy-lines-vr
  'behind-enemy-lines-vr': { start: '2:00' },
  'k_YhddRrvDU': { start: '2:00' },

  // mystical-ninja-vr
  'mystical-ninja-vr': { start: '3:00' },
  'eY7IhAR5LqU': { start: '3:00' },

  // animal-crossing-vr
  'animal-crossing-vr': { start: '1:00' },
  'qXONlV97YAQ': { start: '1:00' },

  // carnevil-vr
  'carnevil-vr': { start: '5:00' },
  'bqyUFgN5OUU': { start: '5:00' },

  // daggerfall-unity-vr
  'daggerfall-unity-vr': { start: '0:40' },
  'artpN5o2vKc': { start: '0:40' },

  // descent-1-2-vr
  'descent-1-2-vr': { start: '2:00' },
  'JQkiFOKlkl4': { start: '2:00' },

  // descent-3-vr
  'descent-3-vr': { start: '2:00' },
  '0M3W7Glswu0': { start: '2:00' },

  // ghost-squad-evolution-vr
  'ghost-squad-evolution-vr': { start: '3:00' },
  'zov4RGwmpf0': { start: '3:00' },

  // gothic2-vr
  'gothic2-vr': { start: '8:00' },
  'dbsjnLCVw-8': { start: '8:00' },

  // gran-turismo-3-vr
  'gran-turismo-3-vr': { start: '3:00' },
  'UQzIiN9SwvE': { start: '3:00' },

  // gunblade-ny-vr
  'gunblade-ny-vr': { start: '2:00' },
  'jOfONbACBTA': { start: '2:00' },

  // hotd4-vr
  'hotd4-vr': { start: '4:00' },
  'jBh8O0l8iug': { start: '4:00' },

  // magic-carpet-vr
  'magic-carpet-vr': { start: '2:00' },
  'i07CSd0f8VI': { start: '2:00' },

  // mega-man-64-vr
  'mega-man-64-vr': { start: '4:00' },
  'PUUKNAc8wpw': { start: '4:00' },

  // opentie-vr
  'opentie-vr': { start: '2:00' },
  'IYks9ZfupZ0': { start: '2:00' },

  // questsam
  'questsam': { start: '0:30' },
  'Zw1phT4fK0Y': { start: '0:30' },

  // rail-chase-2-vr
  'rail-chase-2-vr': { start: '7:00' },
  'mHj4Gr_SY7Q': { start: '7:00' },

  // teraburst-vr
  'teraburst-vr': { start: '5:00' },
  '2MPzU1OBpZU': { start: '5:00' },

  // virtua-cop-2-vr
  'virtua-cop-2-vr': { start: '2:30' },
  'Wd_cD4H6gsE': { start: '2:30' },

  // wwf-no-mercy-vr
  'wwf-no-mercy-vr': { start: '5:00' },
  'tFMdpnK-bg8': { start: '5:00' },

  // ratchet-and-clank-vr
  'ratchet-and-clank-vr': { start: '3:00' },
  'i4qKMyzYV3Q': { start: '3:00' },

  // forsaken-vr
  'forsaken-vr': { start: '1:00' },
  'CqllMMsXv8c': { start: '1:00' },

  // lets-go-jungle-vr
  'lets-go-jungle-vr': { start: '3:00' },
  'Tlf1P1Twl1Q': { start: '3:00' },

  // hotd4-special-vr
  'hotd4-special-vr': { start: '3:00' },
  '9MDLHrvqX3M': { start: '3:00' },

  // nfl-blitz-2000-vr
  'nfl-blitz-2000-vr': { start: '2:00' },
  '_TRRrQVE-Mg': { start: '2:00' },

  // vpinball-vr
  'vpinball-vr': { start: '1:30' },
  'ZQAfHbLqfq4': { start: '1:30' },

  // starship-vr
  'starship-vr': { start: '14:00' },
  'CrGiHBE3YZE': { start: '14:00' },

  // openmohaa-vr
  'openmohaa-vr': { start: '2:00' },
  '-KIk1krj9fU': { start: '2:00' },

  // armsx2-3d
  'armsx2-3d': { start: '7:30' },
  '7PQwEcLB51Q': { start: '7:30' },

  // xwing-revival-vr
  'xwing-revival-vr': { start: '1:30' },
  'hJu7S6qEg24': { start: '1:30' },

  // openxw-vr
  'openxw-vr': { start: '15:00' },
  'Ea_e0qiZz7c': { start: '15:00' },

  // openxvt-vr
  'openxvt-vr': { start: '2:00' },
  'amOYTpdpNYI': { start: '2:00' },

  // supertuxkart-vr
  'supertuxkart-vr': { start: '2:00' },
  'YZDw85U44xo': { start: '2:00' },

  // re-code-veronica-x-vr
  're-code-veronica-x-vr': { start: '4:30' },
  '_2-NZcCqmSs': { start: '4:30' },

  // freespace2-vr
  'freespace2-vr': { start: '7:00' },
  '0SCT-YZp40A': { start: '7:00' },

  // wing-commander-vr
  'wing-commander-vr': { start: '10:00' },
  'S4J_LRKo4LI': { start: '10:00' },

  // wing-commander-2-vr
  'wing-commander-2-vr': { start: '3:00' },
  'ZpIMM-tpdTI': { start: '3:00' },

  // rvgl-vr
  'rvgl-vr': { start: '2:00' },
  '5Ei_opWv9Yk': { start: '2:00' },

  // pikmin-vr
  'pikmin-vr': { start: '7:00' },
  'AsJ8L9qx7MQ': { start: '7:00' },

  // pikmin-2-vr
  'pikmin-2-vr': { start: '0:40' },
  'iCjkQ6TGWt0': { start: '0:40' },

  // outlaws-vr
  'outlaws-vr': { start: '2:00' },
  'gjTwduLNMyk': { start: '2:00' },

  // star-wars-arcade-vr
  'star-wars-arcade-vr': { start: '6:30' },
  'nJv94FPRddA': { start: '6:30' },

  // ultima-4-vr
  'ultima-4-vr': { start: '10:00' },
  'Z9mnNK967Jo': { start: '10:00' },

  // wipeout-pure-vr
  'wipeout-pure-vr': { start: '3:00' },
  'mFOZDsTrw9s': { start: '3:00' },

  // wc-saga-vr
  'wc-saga-vr': { start: '2:00' },
  '_78A7784kSQ': { start: '2:00' },

  // fotg-vr
  'fotg-vr': { start: '3:00' },
  'Yy2Cr9rJHQ4': { start: '3:00' },

  // openarena-vr
  'openarena-vr': { start: '1:00' },
  'BDeqjtsSnhw': { start: '1:00' },

  // urbanterror-vr
  'urbanterror-vr': { start: '2:00' },
  'iF7uJmtLRZ0': { start: '2:00' },

  // scud-race-vr
  'scud-race-vr': { start: '0:20', end: '0:35' },
  'r90VKyOhWvY': { start: '0:20', end: '0:35' },

  // south-park-vr (original N64 gameplay: no Quest footage on YouTube yet)
  'south-park-vr': { start: '20:00', end: '20:15' },
  'xnINbs_mo9I': { start: '20:00', end: '20:15' },

  // metroid-prime-2-vr (original GameCube gameplay: no Quest footage on YouTube yet)
  'metroid-prime-2-vr': { start: '30:00', end: '30:15' },
  'F710WBfa0sY': { start: '30:00', end: '30:15' },

  // xonotic-vr (desktop Xonotic duel gameplay: no Quest footage on YouTube yet)
  'xonotic-vr': { start: '1:00', end: '1:15' },
  'w-yJB0LtcFU': { start: '1:00', end: '1:15' },

  // strikers-charged-vr (original Wii gameplay: no Quest footage on YouTube yet)
  'strikers-charged-vr': { start: '3:00', end: '3:15' },
  'qouu9d4fPxI': { start: '3:00', end: '3:15' },

  // lba2-vr (original PC gameplay: no Quest footage on YouTube yet)
  'lba2-vr': { start: '10:00', end: '10:15' },
  'z6Ls3HKnBZM': { start: '10:00', end: '10:15' },

  // bugdom-vr
  'bugdom-vr': { start: '1:00', end: '1:15' },
  '-leTy9bmmY0': { start: '1:00', end: '1:15' },

  // bugdom-2-vr
  'bugdom-2-vr': { start: '2:35', end: '2:50' },
  'RxfCzJINBjQ': { start: '2:35', end: '2:50' },

  // jurassic-park-arcade-vr
  'jurassic-park-arcade-vr': { start: '1:00', end: '1:15' },
  'rDp0rKjrSYQ': { start: '1:00', end: '1:15' },

  // umbrella-chronicles-vr
  'umbrella-chronicles-vr': { start: '3:38', end: '3:53' },
  'CSk3iaN37Rw': { start: '3:38', end: '3:53' },

  // lunacid-vr
  'lunacid-vr': { start: '1:07', end: '1:22' },
  'k4I-RJvP6mY': { start: '1:07', end: '1:22' },

  // silent-scope-vr (original Dreamcast footage; no Quest recording yet)
  'silent-scope-vr': { start: '6:10', end: '6:25' },
  'u2KXT71UqwI': { start: '6:10', end: '6:25' },

  // virtuatennis3-vr
  'virtuatennis3-vr': { start: '0:12', end: '0:22' },
  'HLOx7s2JFiw': { start: '0:12', end: '0:22' },

  // bioshock-infinite-quest (original PC game footage; no Quest recording found)
  'bioshock-infinite-quest': { start: '2:50', end: '3:00' },
  'RcO4hM7w4bY': { start: '2:50', end: '3:00' },

  // futurama-quest (original PS2 game footage; no Quest recording found)
  'futurama-quest': { start: '8:00', end: '8:10' },
  'VGxI-xH8VX8': { start: '8:00', end: '8:10' },

  // silent-hill-vr (Quest 3 recording of this port, NotAGameAddict)
  'silent-hill-vr': { start: '1:48', end: '2:00' },
  'jmQHxjxKQUk': { start: '1:48', end: '2:00' },

  // silent-hill-3-vr (Quest 3 standalone recording, NotAGameAddict)
  'silent-hill-3-vr': { start: '10:52', end: '11:07' },
  'wUZACFik0WU': { start: '10:52', end: '11:07' },

  // ridge-racer-v-vr (original PS2 game footage; no Quest recording found)
  'ridge-racer-v-vr': { start: '16:37', end: '16:52' },
  'KTl4OT7fQ9A': { start: '16:37', end: '16:52' },

  // jak-and-daxter-vr (PC VR recording of the VR mod, NotAGameAddict; no Quest recording found)
  'jak-and-daxter-vr': { start: '2:50', end: '3:05' },
  'VrQJMi8Qhk8': { start: '2:50', end: '3:05' },

  // scp-containment-breach-vr (original PC game footage, FuryBlaze; no Quest recording found)
  'scp-containment-breach-vr': { start: '1:56', end: '2:11' },
  'PNtRQu0TbMU': { start: '1:56', end: '2:11' },

  // warioware-twisted-vr (original GBA longplay; no Quest recording found)
  'warioware-twisted-vr': { start: '82:05', end: '82:20' },
  '3Cu7EEq8p5U': { start: '82:05', end: '82:20' },

  // bully-vr (VR recording of the mod, VirtualizateVR)
  'bully-vr': { start: '0:40', end: '0:55' },
  'HvTG2WS-X-Q': { start: '0:40', end: '0:55' },

  // vtmb-resource-vr (Quest standalone recording, NotAGameAddict)
  'vtmb-resource-vr': { start: '10:21', end: '10:33' },
  '7ybdeXu4RSQ': { start: '10:21', end: '10:33' },

  // gran-turismo-4-vr (GT4 Revisited 0.1.0 trailer by its author, Matthew Pulsipher)
  'gran-turismo-4-vr': { start: '0:08', end: '0:23' },
  'QYgQLnDJdIw': { start: '0:08', end: '0:23' },

  // m64plus-quest (M64Plus FZ, the app this fork builds on, on a Quest 2; OneMore1UP)
  'm64plus-quest': { start: '0:42', end: '0:57' },
  'mDX8NmMERqs': { start: '0:42', end: '0:57' },

  // splatquest (original Wii U Turf War footage; no Quest recording yet)
  'splatquest': { start: '4:10', end: '4:25' },
  'vFi1hlKtDe8': { start: '4:10', end: '4:25' },

  // mario-kart-arcade-gp-vr (original arcade footage, GP 2; no Quest recording yet)
  'mario-kart-arcade-gp-vr': { start: '7:00', end: '7:14' },
  'KJ-8iBx6gWk': { start: '7:00', end: '7:14' },

  // black-vr (Quest standalone recording by the port author, Bassquake)
  'black-vr': { start: '1:20', end: '1:35' },
  'xVwFgBVxQNE': { start: '1:20', end: '1:35' },

  // borderlands-2-vr-standalone (PC VR footage of Borderlands 2 VR, T0X1N; no Quest recording of this port found)
  'borderlands-2-vr-standalone': { start: '4:28', end: '4:43' },
  'LQ7BFRIMwk4': { start: '4:28', end: '4:43' },

  // mareshine-quest (original GameCube longplay, Crystal Longplays; no Quest recording found)
  'mareshine-quest': { start: '12:24', end: '12:39' },
  'D5QOyn-tXH4': { start: '12:24', end: '12:39' },

  // redriver-vr-enhanced: the card plays the author's whole Quest video (FafBt4-Owts), no window.
  // The hover MP4 is 2D Driver 2 footage (World-of-Longplays hfEF_z0JfcQ, 6:54-7:09): the author's video would not download.

  // timesplitters-future-perfect-vr (Quest 3 recording by the port author, Yurgil)
  'timesplitters-future-perfect-vr': { start: '1:25', end: '1:40' },
  'yMOOt4O6xBM': { start: '1:25', end: '1:40' },

  // surgeon-simulator-vr (Quest 3 recording of this port, EVERYDAY VR Gameplay)
  'surgeon-simulator-vr': { start: '0:53', end: '1:08' },
  'yQ4_UE1kZTk': { start: '0:53', end: '1:08' },

  // mafia-vr (Quest recording of this port, NotAGameAddict)
  'mafia-vr': { start: '7:12', end: '7:27' },
  'CTaIG-TLXQU': { start: '7:12', end: '7:27' },

  // timesplitters-2-vr (Quest recording of this port, NotAGameAddict)
  'timesplitters-2-vr': { start: '7:18', end: '7:33' },
  '24HWY3KSzQ8': { start: '7:18', end: '7:33' },

  // stalker-cop-vr (Quest recording of this port, NotAGameAddict)
  'stalker-cop-vr': { start: '1:52', end: '2:07' },
  'yuTYcwIKZzk': { start: '1:52', end: '2:07' },

  // flatout-2-vr (Quest recording of this port, NotAGameAddict)
  'flatout-2-vr': { start: '0:30', end: '0:45' },
  'i9d1CuZZBIE': { start: '0:30', end: '0:45' },

  // miside-vr (Quest recording of this port, NotAGameAddict)
  'miside-vr': { start: '13:46', end: '14:01' },
  'gbd-mDPTyoo': { start: '13:46', end: '14:01' },

  // star-wars-racer-n64-vr (Quest standalone recording of the N64 version, Press start to begin)
  'star-wars-racer-n64-vr': { start: '7:45', end: '8:00' },
  'EWRR0f61lsI': { start: '7:45', end: '8:00' },

  // battlefront-1-2-vr (Native Quest recording from Port Royale, the author's project)
  'battlefront-1-2-vr': { start: '4:16', end: '4:31' },
  'cWYcW9Vv6Pw': { start: '4:16', end: '4:31' },

  // repo-vr (RepoXR standalone on a Quest 3, EVERYDAY VR Gameplay)
  'repo-vr': { start: '2:00', end: '2:15' },
  '1UbvQu4OxRY': { start: '2:00', end: '2:15' },

  // peak-vr (PC VR footage of the PeakVR mod this port is based on, FastLawyer; no Quest recording found)
  'peak-vr': { start: '22:15', end: '22:30' },
  'x0ymnQ6F740': { start: '22:15', end: '22:30' },

  // lethal-company-vr (LCVR release trailer by DaXcess (PC VR mod this port is based on); no Quest recording found)
  'lethal-company-vr': { start: '0:05', end: '0:15' },
  'm7WGpI4Q8Q0': { start: '0:05', end: '0:15' }
}
