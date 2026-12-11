-- GT4 Revisited becomes the main Gran Turismo 4 VR build, and three new ports:
--   gran-turismo-4-vr -> GT4 Revisited (matt-pulsipher/GT4-revisited) v0.2.0, package org.gt4revisited.gt4r.
--     SgtBilko76's GT4 Online VR and GT4 Spec II VR move to Other builds on the same page (app/data/otherBuilds.ts).
--   M64Plus Quest (maxnau89/mupen64plus-ae-quest) v1.2-quest, package org.mupen64plusae.v3.quest
--   SplatQuest, Splatoon VR (cpstest-tech/SplatQuest) v0.1.2, launcher package com.cpstest.splatquest
--   Mario Kart Arcade GP VR, QuestGP (Trastorillo/QuestGP) v1.4, package io.github.opengp.quest (from its release notes)
-- Package ids of the APKs read with scripts/verify-apk-packages.mjs (QuestGP ships no APK).
--
-- Covers: SteamGridDB 920x430 grids 26226 (Splatoon), 182414 (Mario Kart Arcade GP), 711416 (Mupen64Plus).
-- Videos: GT4 Revisited trailer by its author; M64Plus FZ (the app this fork builds on) on a Quest 2, OneMore1UP;
-- Splatoon and Mario Kart Arcade GP 2 are 2D footage of the original games (no Quest recording found).
--
-- Apply in the Supabase SQL editor after merge.

begin;

update public.ports set
  title = 'Gran Turismo 4 VR (GT4 Revisited)',
  developer = 'matt-pulsipher',
  developer_url = 'https://github.com/matt-pulsipher',
  short_description = 'An open-source reimplementation of Gran Turismo 4 with a native Quest build: menus on a large virtual screen and races in stereo 3D from the driver''s seat, from your own disc image.',
  category = 'engine_recreation',
  status = 'in_development',
  cover_image_url = 'https://questports-media.questports.workers.dev/covers/gran-turismo-4-vr.png',
  youtube_video_id = 'QYgQLnDJdIw',
  supported_hardware = array['Quest 2', 'Quest 3', 'Quest 3S', 'Quest Pro']::text[],
  locomotion_types = array['Seated']::text[],
  has_6dof_controls = false,
  internal_storage_path = '/sdcard/Download/',
  base_game_url = 'https://en.wikipedia.org/wiki/Gran_Turismo_4',
  base_game_store = 'Requires your own copy (PlayStation 2 disc image, .iso or .chd)',
  port_download_url = 'https://github.com/matt-pulsipher/GT4-revisited/releases/download/v0.2.0/gt4r-quest.apk',
  port_download_source = 'GitHub Releases',
  github_url = 'https://github.com/matt-pulsipher/GT4-revisited',
  latest_version = 'v0.2.0',
  last_github_update = '2026-12-08T06:10:59Z',
  featured = false,
  installation_guide = $guide$### Overview
**GT4 Revisited** is an open-source reimplementation of **Gran Turismo 4**, built on the engine of GT3 Revisited by the same author. It contains no game code or data: everything is read at runtime from a disc image of your own copy. The Quest build, `gt4r-quest.apk`, shows the menus on a large virtual screen in front of you and puts you in the car's seat for races, in stereo 3D. This listing is release **v0.2.0**.

The project reports the whole game running, with gaps: Arcade, Gran Turismo mode with licenses, events, championships and missions, the garage, shops and saves, 2 Player Battle, the Replay Theater, Photo Travel and Prologue's School Mode.

> [!NOTE]
> **Early Quest build.** The author's VR notes say the Quest APK builds, but it has not been run on a headset by the project yet. Expect problems, and report them on GitHub.

**Install type: APK plus your own disc image.** No PC tool has to convert anything.

---

### What you need
1. A Meta Quest 2, 3, 3S or Pro with **Developer Mode** on.
2. A disc image (`.iso` or `.chd`) made from your own Gran Turismo 4. Supported discs: US `SCUS-97328` v1.01 and v2.00, PAL `SCES-51719` (English, French, German, Italian, Spanish), Japan `SCPS-17001`, Korea, China and Asia releases, and Gran Turismo 4 Prologue.

---

### Step-by-step installation
1. Install `gt4r-quest.apk` from the [release page](https://github.com/matt-pulsipher/GT4-revisited/releases/tag/v0.2.0) with SideQuest or `adb install gt4r-quest.apk`.
2. Copy your disc image to the headset, for example into `Download`.
3. Open **GT4 Revisited** from **Library → Unknown Sources**, choose **Choose a disc image** and pick your image in the file picker. It is remembered for the next launches.

A newer release installs over this one and keeps your saves and settings. The Quest APK has the same app identity as the Android one, so a headset holds one or the other.

### Other builds
SgtBilko76's **GT4 Online VR** and **GT4 Spec II VR** (Quest 3, head-tracked races) are still listed under **Other builds** on this page. They use different APKs, disc versions and folders.$guide$,
  troubleshooting_notes = 'The Quest build has not been run on a headset by the project yet. Report problems with your headset model on GitHub.'
where slug = 'gran-turismo-4-vr';

insert into public.ports (
  slug, title, developer, developer_url, short_description, category, status, cover_image_url, youtube_video_id, supported_hardware, locomotion_types, has_6dof_controls, internal_storage_path, base_game_url, base_game_store, port_download_url, port_download_source, github_url, latest_version, last_github_update, featured, installation_guide, troubleshooting_notes
) values
(
  'm64plus-quest',
  'M64Plus Quest (N64 Emulator)',
  'maxnau89',
  'https://github.com/maxnau89',
  'A Nintendo 64 emulator for Quest, forked from Mupen64Plus-AE: your games on a big movable screen in VR, with netplay and RetroAchievements.',
  'emulator',
  'playable_beta',
  'https://questports-media.questports.workers.dev/covers/m64plus-quest.png',
  'mDX8NmMERqs',
  array['Quest 3']::text[],
  array['Seated']::text[],
  false,
  '/sdcard/Download/',
  'https://en.wikipedia.org/wiki/Nintendo_64',
  'Requires your own N64 ROMs',
  'https://github.com/maxnau89/mupen64plus-ae-quest/releases/download/v1.2-quest/M64PlusQuest-1.2.apk',
  'GitHub Releases',
  'https://github.com/maxnau89/mupen64plus-ae-quest',
  'v1.2-quest',
  '2026-09-28T17:54:24Z',
  false,
  $guide$### Overview
**M64Plus Quest** is a fork of the Mupen64Plus-AE Nintendo 64 emulator made for Meta Quest. The library opens as a normal 2D panel; starting a game switches to immersive VR with the game on a large screen you can move and resize, and some games can be played in 3D or immersive mode. It adds netplay (with phones running Mupen64Plus-AE too) and RetroAchievements (softcore). This listing is release **v1.2-quest**.

**Install type: APK plus your own ROMs.** No PC tool has to convert anything.

---

### What you need
1. A Meta Quest with **Developer Mode** on. Developed and tested on Quest 3; the author expects other Quest models to work, but has not tried them.
2. Your own N64 ROMs (`.z64`, `.n64`, `.v64`).

---

### Step-by-step installation
1. Install `M64PlusQuest-1.2.apk` from the [release page](https://github.com/maxnau89/mupen64plus-ae-quest/releases/tag/v1.2-quest) with SideQuest or `adb install -r M64PlusQuest-1.2.apk`.
2. Copy your ROMs to the headset: download them in the Quest Browser, or copy them over USB, for example into `Download`.
3. Open **M64Plus Quest** from **Library → Unknown Sources**, choose **Add ROMs** and point it at that folder.

### Playing
**Hold the Menu button** for the in-game menu: save and load states, screen adjustment, passthrough, speed and exit. **Adjust screen** lets you drag the screen with a grip and resize it with a stick.$guide$,
  null
),
(
  'splatquest',
  'SplatQuest (Splatoon VR)',
  'cpstest-tech',
  'https://github.com/cpstest-tech',
  'Splatoon (Wii U), statically recompiled to run natively on Quest 3 in first-person VR or on a theater screen. Built on your PC from your own European dump.',
  'decompilation',
  'in_development',
  'https://questports-media.questports.workers.dev/covers/splatquest.png',
  'vFi1hlKtDe8',
  array['Quest 3', 'Quest 3S']::text[],
  array['Smooth Locomotion', 'Standing']::text[],
  true,
  '/sdcard/Android/data/com.cpstest.splatquest/',
  'https://en.wikipedia.org/wiki/Splatoon_(video_game)',
  'Requires your own Wii U dump (Europe, v16 + update 288)',
  'https://github.com/cpstest-tech/SplatQuest/releases/tag/v0.1.2',
  'GitHub Releases',
  'https://github.com/cpstest-tech/SplatQuest',
  'v0.1.2',
  '2026-12-10T22:15:06Z',
  false,
  $guide$### Overview
**SplatQuest** is an unofficial native VR port of **Splatoon** (Wii U) for Meta Quest 3 and 3S. The game's code is statically recompiled to ARM64 and runs on the headset with Vulkan and OpenXR; there is no emulator. It has a first-person mode (your head is the camera, your hand aims and fires, crouching turns you into a squid, the GamePad map is on your wrist), a theater mode on a big virtual screen, and online play on a community server. This listing is release **v0.1.2**.

> [!WARNING]
> **Work in progress.** Expect glitches, missing effects, stutter and the occasional crash.

**Install type: built on your PC.** The SplatQuest Builder converts your own game dump on your computer and installs it on the headset over USB.

---

### What you need
1. A **Meta Quest 3 or 3S** with **Developer Mode** on, and a USB cable that carries data.
2. Your own dump of **Splatoon, European version**: base game **v16** and update **288** (folders `code`, `content`, `meta`). The US and Japanese versions are not supported on Quest.
3. A Windows 10/11 x64, Linux x86-64 (glibc 2.35+) or macOS 11+ computer with about **35 GB** free, and about 3 GB free on the headset.

---

### Step-by-step installation
1. Download **SplatQuest Builder** for your computer from the [release page](https://github.com/cpstest-tech/SplatQuest/releases/tag/v0.1.2) and start it.
2. Select your European base game (v16) and update 288 folders, then choose the language and your player name.
3. Connect the headset by USB while it is awake, put it on and accept **Allow USB debugging**.
4. Press **Install**. The Builder recompiles your game, backs up the saves on the headset and copies the files. The first install takes a while.
5. On the headset, open **Library → Unknown Sources** and start **SplatQuest**.

Hold the left menu button for settings (comfort, aiming, resolution, refresh rate, online account). Runtime updates arrive in the headset; the Builder is only needed again when the recompiler changes.

Do not share your game files, the Builder's output folder or an exported Quest ZIP.$guide$,
  'Only the European v16 dump with update 288 works. Report problems with your headset model and the log on GitHub.'
),
(
  'mario-kart-arcade-gp-vr',
  'Mario Kart Arcade GP VR (QuestGP)',
  'Trastorillo',
  'https://github.com/Trastorillo',
  'Mario Kart Arcade GP 1 and 2 in VR on Quest, from OpenGP''s static recompilation of the Triforce arcade games. The APK is built on a Windows PC from your own disc images.',
  'decompilation',
  'playable_beta',
  'https://questports-media.questports.workers.dev/covers/mario-kart-arcade-gp-vr.png',
  'KJ-8iBx6gWk',
  array['Quest 3']::text[],
  array['Seated']::text[],
  false,
  '/sdcard/Android/data/io.github.opengp.quest/files/ISO/',
  'https://en.wikipedia.org/wiki/Mario_Kart_Arcade_GP',
  'Requires your own Triforce disc images (.iso or .gcm)',
  'https://github.com/Trastorillo/QuestGP/releases/download/v1.4/OpenGP-Quest-1.4-compilador.zip',
  'GitHub Releases',
  'https://github.com/Trastorillo/QuestGP',
  'v1.4',
  '2026-12-05T10:33:42Z',
  false,
  $guide$### Overview
**QuestGP** (OpenGP Quest) brings **Mario Kart Arcade GP** and **Mario Kart Arcade GP 2** (Namco, Triforce arcade, 2005 and 2007) to Meta Quest in VR. It is built on OpenGP, a static recompilation of the arcade games: the game code is translated ahead of time and runs natively, without an emulator. This listing is release **v1.4**, which renders straight to the headset's memory and adjusts resolution and frame rate to the GPU load.

**Install type: built on your PC.** The release is a Windows build kit, not a ready APK: it builds the APK from your own disc images.

---

### What you need
1. A Meta Quest 3 with **Developer Mode** on (other models untested).
2. A Windows PC.
3. Your own disc images of Mario Kart Arcade GP and/or GP 2 (`.iso` or `.gcm`).

---

### Step-by-step installation
1. Download `OpenGP-Quest-1.4-compilador.zip` from the [release page](https://github.com/Trastorillo/QuestGP/releases/tag/v1.4) and unzip it.
2. Put your disc images in its `ISO` folder and run `COMPILAR-APK.bat`. `LEEME.txt` (Spanish) has the details.
3. Install the APK it builds with SideQuest or `adb install`.
4. Copy your disc image to `Android/data/io.github.opengp.quest/files/ISO/` (or `Download`) on the headset, then open the app from **Library → Unknown Sources**.

If the picture has problems, `zero_copy = 0` in `xr.ini` goes back to the older rendering path.$guide$,
  null
)
on conflict (slug) do nothing;

commit;
