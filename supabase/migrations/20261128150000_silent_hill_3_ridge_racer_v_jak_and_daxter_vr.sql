-- Add Silent Hill 3 VR (moistman42069/SilentHill3-Quest-VR), Ridge Racer V VR (SgtBilko76/ridgeracer5-vr)
-- and Jak and Daxter VR (moistman42069/JakAndDaxter-Quest-VR).
-- Silent Hill 3: package dev.sh3quest.vr, Ridge Racer V: package com.bilko.rr5vr, Jak and Daxter: package
-- dev.jakquest.vr, all read from the latest release APKs with scripts/verify-apk-packages.mjs.
-- All need the player's own game files (no game data in the APK). Jak and Daxter's headset launcher builds
-- each game from the player's .iso on the device (README, docs/BUILDING.md).
--
-- Covers: SteamGridDB 920x430 capsules in public/covers (SGDB grids 556688, 598773, 364340).
-- Videos: Silent Hill 3 is a Quest 3 standalone recording (NotAGameAddict); Jak and Daxter is a PC VR
-- recording of the VR mod (NotAGameAddict); Ridge Racer V is 2D footage of the original PS2 game
-- (no Quest recording found). Upload covers and previews to questports-media before the site deploy.
--
-- Apply manually in the Supabase SQL editor after merge.
-- Do not run this from CI or against production from the agent.

begin;

insert into public.ports (
  slug, title, developer, developer_url, short_description, category, status, cover_image_url,
  youtube_video_id, supported_hardware, locomotion_types, has_6dof_controls, internal_storage_path,
  base_game_url, base_game_store, port_download_url, port_download_source, github_url, latest_version,
  last_github_update, featured, installation_guide, troubleshooting_notes
) values
(
  'silent-hill-3-vr',
  'Silent Hill 3 VR',
  'moistman42069',
  'https://github.com/moistman42069',
  'Silent Hill 3 in standalone Quest VR, running your own PC copy of the game. Unofficial fan port, testers wanted.',
  'decompilation',
  'playable_beta',
  'https://questports-media.questports.workers.dev/covers/silent-hill-3-vr.png',
  'wUZACFik0WU',
  array['Quest 2', 'Quest 3', 'Quest 3S', 'Quest Pro'],
  array['Seated', 'Standing'],
  true,
  'N/A (the launcher copies your game folder or .zip onto the headset)',
  'https://en.wikipedia.org/wiki/Silent_Hill_3',
  'Requires your own PC copy of Silent Hill 3 (2003), any edition',
  'https://github.com/moistman42069/SilentHill3-Quest-VR/releases/download/v0.1.10/SH3QuestVR-0.1.10.apk',
  'GitHub Releases',
  'https://github.com/moistman42069/SilentHill3-Quest-VR',
  'v0.1.10',
  '2026-11-28T16:28:46Z',
  false,
  $guide$### Overview
**Silent Hill 3 VR** runs Silent Hill 3 natively on Meta Quest as a standalone app. The game's code is statically recompiled to ARM64 (no emulator), and the VR layer sits on top. It is an unofficial fan port and a test release (v0.1.10).

**Install type: APK plus your own game files.** The APK contains no game. You copy your own PC copy of the game to the headset.

---

### What you need
1. A Meta Quest headset (Quest 3 or 3S; Quest 2 and Pro are also listed by the project) with **Developer Mode** on.
2. Your own **Silent Hill 3 (2003) for Windows PC**, in any edition: the game folder with `sh3.exe` and its data (about 5 GB), or a `.zip` of that folder.

The project's README lists which exe copies are accepted. If the launcher reports a wrong version, check that list first.

---

### Step-by-step installation
1. Install `SH3QuestVR-0.1.10.apk` from the [release page](https://github.com/moistman42069/SilentHill3-Quest-VR/releases/latest), using SideQuest or `adb install`.
2. Copy your game folder, or a `.zip` of it, to the headset.
3. Open **SH3 Quest VR**, choose the game folder, then start **Play in VR**.
4. If the launcher offers an update, accept it. It can also be updated from the launcher's Updates option.

### Reporting problems
Use the launcher's "Save a report to Download" option and attach the logs to a GitHub issue on the project page.$guide$,
  null
),
(
  'ridge-racer-v-vr',
  'Ridge Racer V VR',
  'SgtBilko76',
  'https://github.com/SgtBilko76',
  'Ridge Racer V on Quest 3 on a big curved 3D screen, with a head-tracked VR view once the race starts. Built from your own disc image.',
  'decompilation',
  'playable_beta',
  'https://questports-media.questports.workers.dev/covers/ridge-racer-v-vr.jpg',
  'KTl4OT7fQ9A',
  array['Quest 3'],
  array['Seated'],
  false,
  '/sdcard/RidgeRacerV/',
  'https://en.wikipedia.org/wiki/Ridge_Racer_V',
  'Requires your own Ridge Racer V (PS2, US release SLUS-20002) disc image',
  'https://github.com/SgtBilko76/ridgeracer5-vr/releases/download/v0.3.0/RidgeRacerV-VR-0.3.0.apk',
  'GitHub Releases',
  'https://github.com/SgtBilko76/ridgeracer5-vr',
  'v0.3.0',
  '2026-11-23T16:24:31Z',
  false,
  $guide$### Overview
**Ridge Racer V VR** is a standalone VR port of the PS2 racer for Meta Quest 3. It races on a big curved 3D screen with real stereo depth, and once a race has started you can switch to a head-tracked VR view.

**Install type: APK plus your own disc image.** The APK contains no game code or data. The app reads the game from an `.iso` you provide and checks that it is the US release.

---

### What you need
1. A **Meta Quest 3** with **Developer Mode** on.
2. Your own **Ridge Racer V (PS2), US release (SLUS-20002)** disc image, as an `.iso` file.

---

### Step-by-step installation
1. Install `RidgeRacerV-VR-0.3.0.apk` from the [release page](https://github.com/SgtBilko76/ridgeracer5-vr/releases), using SideQuest or `adb install -r`.
2. Copy your disc image (any file name ending in `.iso`) to `/sdcard/RidgeRacerV` on the headset.
3. Start **Ridge Racer V VR** from **Library → Unknown Sources**. Allow access to all files when asked.
4. If the image is missing, or it is not the right version, the app says so inside the headset.

Saves are kept in `/sdcard/RidgeRacerV/memcard.ps2`.

### Controls (summary)
- **Accelerate:** right trigger / A. **Brake:** left trigger / X.
- **Steer:** left stick (analog). **Shift:** right and left grips.
- **Change view:** B. **VR menu** (screen distance, size, 3D strength): hold the left stick click for one second, or press the Menu button.
- **VR view ↔ curved screen:** press both stick clicks after the race has started.

The full controller map is in the [project page](https://portroyale.online/ridgeracer5.html).$guide$,
  null
),
(
  'jak-and-daxter-vr',
  'Jak and Daxter VR',
  'moistman42069',
  'https://github.com/moistman42069',
  'The Jak and Daxter trilogy (PS2) in standalone Quest VR, running natively through OpenGOAL. Unofficial test release; built from your own disc images.',
  'decompilation',
  'playable_beta',
  'https://questports-media.questports.workers.dev/covers/jak-and-daxter-vr.jpg',
  'VrQJMi8Qhk8',
  array['Quest 2', 'Quest 3', 'Quest 3S'],
  array['Seated', 'Standing'],
  true,
  'N/A (the launcher imports your .iso and builds the game on the headset)',
  'https://en.wikipedia.org/wiki/Jak_and_Daxter:_The_Precursor_Legacy',
  'Requires your own Jak and Daxter disc images (.iso), any region',
  'https://github.com/moistman42069/JakAndDaxter-Quest-VR/releases/download/v0.1.9/JakQuestVR-0.1.9.apk',
  'GitHub Releases',
  'https://github.com/moistman42069/JakAndDaxter-Quest-VR',
  'v0.1.9',
  '2026-11-23T16:24:45Z',
  false,
  $guide$### Overview
**Jak and Daxter VR** brings the PS2 trilogy (Jak and Daxter: The Precursor Legacy, Jak II and Jak 3) to Meta Quest as a standalone app. The games run natively through [OpenGOAL](https://opengoal.dev), with a VR layer that shows them in first person through Jak's eyes, or in third person where first person does not fit (vehicles, turrets, the Zoomer). It is an unofficial fan port and a test release (v0.1.9). The project's main purpose right now is collecting logs, so please send them if something goes wrong.

**Install type: APK plus your own disc images.** The APK contains no game. The headset builds each game from your disc image the first time you add it.

---

### What you need
1. A **Meta Quest 2, 3 or 3S** with **Developer Mode** on.
2. Your own disc images of the games (`.iso`), from any region (US, PAL, Japanese, Korean).

---

### Step-by-step installation
1. Install `JakQuestVR-0.1.9.apk` from the [release page](https://github.com/moistman42069/JakAndDaxter-Quest-VR/releases/latest), using SideQuest or `adb install`.
2. Open **Jak and Daxter VR** from the headset's library and follow the launcher.
3. Add each game's disc image. The launcher builds that game from source on the headset. This takes time, so keep the headset on and charged.
4. Start the game from the launcher. The VR menu has the options and the launcher's own updater.

### Reporting problems
The launcher can save logs. Send them with a description of what happened to the project's GitHub issues.$guide$,
  null
)
on conflict (slug) do nothing;

commit;
