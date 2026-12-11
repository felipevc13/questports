-- Add six ports (five from port_suggestions, plus Mareshine Quest):
--   Black VR (Bassquake/Black-VR), package com.bassquake.black.vr
--   Borderlands 2 VR Standalone (Charliebear31/borderlands2-vr-standalone), package com.bl2vrport.borderlands2vr
--   Mareshine Quest, Super Mario Sunshine VR (Trastorillo/mareshinequest), package io.github.them3dium.mareshine.quest
--   REDRIVER: VR Enhanced, Driver and Driver 2 (zobnin/redriver-vr-enhanced), package io.github.opendriver2.quest
--   TimeSplitters: Future Perfect VR (Yurgil/timesplitters-future-perfect-quest3), package org.tsfp.quest
--   Surgeon Simulator: Experience Reality VR (lauti8483/SURGEON-SIMULATOR-QUEST-3-STANDALONE), package com.lauti8483.surgeonquest3
-- Package ids read from the release APKs with scripts/verify-apk-packages.mjs.
--
-- Covers: SteamGridDB 920x430 grids 228811 (Black), 468690 (Borderlands 2 VR), 106342 (Super Mario Sunshine),
-- 185934 (Driver 2), 10335 (TimeSplitters: Future Perfect); Surgeon Simulator: Experience Reality has no wide
-- SteamGridDB grid, so its cover is the Steam store header (app 518920) scaled to 920x430.
-- Videos: Black, TimeSplitters and REDRIVER use the port authors' own Quest recordings; Surgeon Simulator is a
-- Quest 3 recording of this port (EVERYDAY VR Gameplay). Borderlands 2 VR is PC VR footage of the original game
-- (T0X1N) and Mareshine is 2D footage of the original GameCube game (Crystal Longplays): no Quest recording found.
-- REDRIVER's hover MP4 is 2D Driver 2 footage (World-of-Longplays): the author's video could not be downloaded.
--
-- Apply in the Supabase SQL editor after merge.

begin;

insert into public.ports (
  slug, title, developer, developer_url, short_description, category, status, cover_image_url,
  youtube_video_id, supported_hardware, locomotion_types, has_6dof_controls, internal_storage_path,
  base_game_url, base_game_store, port_download_url, port_download_source, github_url, latest_version,
  last_github_update, featured, installation_guide, troubleshooting_notes
) values
(
  'black-vr',
  'Black VR',
  'Bassquake',
  'https://github.com/Bassquake',
  'Criterion''s 2006 Xbox shooter Black, recompiled to run natively on Quest in full 6DoF VR. Bring your own Xbox disc.',
  'decompilation',
  'playable_beta',
  'https://questports-media.questports.workers.dev/covers/black-vr.jpg',
  'xVwFgBVxQNE',
  array['Quest 2', 'Quest 3', 'Quest 3S'],
  array['Smooth Locomotion', 'Standing'],
  true,
  '/sdcard/Android/data/com.bassquake.black.vr/files/assets/',
  'https://en.wikipedia.org/wiki/Black_(video_game)',
  'Requires your own original Xbox copy of Black (USA or Europe)',
  'https://github.com/Bassquake/Black-VR/releases/download/v1.3.1/black-vr-1.3.1-quest-arm64-v8a-release.apk',
  'GitHub Releases',
  'https://github.com/Bassquake/Black-VR',
  'v1.3.1',
  '2026-12-10T21:16:13Z',
  false,
  $guide$### Overview
**Black VR** brings the original Xbox shooter **Black** (Criterion, 2006) to Meta Quest as full 6DoF VR. It is built on RanggaCasper's unofficial native Android port, which recompiles the game's `default.xbe` with TGP482's XboxXBE-Recomp; Bassquake added the VR support. This listing is release **v1.3.1**.

**Install type: APK plus your own game files.** The APK holds only the recompiled program code. Levels, models, textures, sound, music and videos come from your own copy of the game.

---

### What you need
1. A Meta Quest with **Developer Mode** on, a PC, a USB cable and SideQuest.
2. Your own original Xbox **Black** (USA or Europe): a disc image (`.iso`), or `default.xbe` with its data folders.

---

### Step-by-step installation
1. Install `black-vr-1.3.1-quest-arm64-v8a-release.apk` from the [release page](https://github.com/Bassquake/Black-VR/releases/tag/v1.3.1) with SideQuest.
2. Open **Black VR** once from **Library → Unknown Sources**, allow **all files access**, then quit it. This creates `Android/data/com.bassquake.black.vr/files/assets` on the headset.
3. In SideQuest's file manager, copy your `.iso` (or `default.xbe` with its data folders) into `sdcard > Android > data > com.bassquake.black.vr > files > assets`.
4. Open **Black VR** again. It finds the game and starts.

To switch weapons, hold the **right grip** and push the thumbstick up or down. Settings, saves and logs are in `Android/data/com.bassquake.black.vr/files`.

### Known issues
- The Walther 2000 has no crosshair, fires off target, and its scope zoom is not right yet.
- Uninstalling Black VR deletes that whole folder, including your saves and the game copy. Copy them to your PC first. Installing an update over the top keeps them.
- **Installed Black VR before 6 December 2026?** That early build was signed with a temporary key, so newer versions will not install over it. Back up `Android/data/com.bassquake.black.vr/files`, uninstall once, install the latest release, then copy the folder back.$guide$,
  null
),
(
  'borderlands-2-vr-standalone',
  'Borderlands 2 VR Standalone',
  'Charliebear31',
  'https://github.com/Charliebear31',
  'Your own Steam copy of Borderlands 2 VR running natively on Quest: recompiled for ARM, DXVK graphics, no PC or streaming.',
  'decompilation',
  'playable_beta',
  'https://questports-media.questports.workers.dev/covers/borderlands-2-vr-standalone.jpg',
  'LQ7BFRIMwk4',
  array['Quest 2', 'Quest 3'],
  array['Smooth Locomotion', 'Standing'],
  true,
  '/sdcard/Borderlands2VR/',
  'https://store.steampowered.com/app/991260/',
  'Steam',
  'https://github.com/Charliebear31/borderlands2-vr-standalone/releases/download/v0.4/Borderlands2VR-Standalone-0.4.apk',
  'GitHub Releases',
  'https://github.com/Charliebear31/borderlands2-vr-standalone',
  'v0.4',
  '2026-12-11T05:20:57Z',
  false,
  $guide$### Overview
**Borderlands 2 VR Standalone** runs your own copy of **Borderlands 2 VR** (PC, Steam app 991260) natively on Meta Quest, with no PC and no streaming. The game's Windows executable is statically recompiled to ARM64, Direct3D 11 runs on the Quest's Vulkan driver through DXVK, and the game's own OpenVR calls are translated to OpenXR, so its stereo rendering, motion controls and VR menus are the original's. Built for Quest 2; Quest 3 also runs it. This listing is release **v0.4**: expect about 30 fps in levels on Quest 2. It is still a work in progress.

**Install type: APK plus your own game files.** The APK has no game files or game code. You need to own Borderlands 2 VR on Steam.

---

### What you need
1. A **Meta Quest 2 or 3** with **Developer Mode** on.
2. Borderlands 2 VR on your Steam account, and about **10.8 GB** free on the headset.

---

### Step-by-step installation
1. Install `Borderlands2VR-Standalone-0.4.apk` from the [release page](https://github.com/Charliebear31/borderlands2-vr-standalone/releases/tag/v0.4) with SideQuest or `adb install -r`.
2. Open the app once and allow file access. This creates `/sdcard/Borderlands2VR/`.
3. Get the game files, one of two ways:
   - **Download from Steam inside the launcher** (Play page → **Download from Steam**). Sign in with your Steam account and approve on your phone, or use a QR code. The download is about 10.8 GB over Wi-Fi and resumes if interrupted. The password goes only to Steam's login and is not saved.
   - **Or copy from your PC:** from `steamapps\common\Borderlands 2 VR`, copy `Binaries`, `Engine`, `Gearbox`, `WillowGame` and `DLC` into `/sdcard/Borderlands2VR/`.
4. Open the app again. When the launcher says the game was found, press **Launch Game**. The first launch takes longer; later launches reach the title menu in about 80 seconds.

Updating over 0.3 keeps your game files and saves.

### Troubleshooting
- **Eyes look swapped, or the game is laggy:** press **Reset to default settings** in VR Settings.
- **Slow or blurry:** lower Render scale a little and keep the Upscaler on. Settings apply the next time the game starts.
- **Black screen at start:** close it and start it again.
- Logs are in `Android/data/com.bl2vrport.borderlands2vr/files` (`log.txt`, `launcher-crash.txt`, `steam-log.txt`); attach them to a GitHub issue.$guide$,
  null
),
(
  'mareshine-quest',
  'Mareshine Quest (Super Mario Sunshine VR)',
  'Trastorillo',
  'https://github.com/Trastorillo',
  'Super Mario Sunshine built natively from the decompilation, in VR on Quest: a window, a tabletop diorama or fully immersive.',
  'decompilation',
  'playable_beta',
  'https://questports-media.questports.workers.dev/covers/mareshine-quest.jpg',
  'D5QOyn-tXH4',
  array['Quest 3'],
  array['Seated', 'Standing', 'Virtual Screen (stereo 3D)', 'Mixed Reality (passthrough)'],
  true,
  '/sdcard/Download/',
  'https://en.wikipedia.org/wiki/Super_Mario_Sunshine',
  'Requires your own Super Mario Sunshine GameCube disc image (GMSE01, revision 0)',
  'https://github.com/Trastorillo/mareshinequest/releases/download/v2.4-quest/mareshine-2.4.apk',
  'GitHub Releases',
  'https://github.com/Trastorillo/mareshinequest',
  'v2.4-quest',
  '2026-12-11T15:07:18Z',
  false,
  $guide$### Overview
**Mareshine Quest** is the virtual reality version of **Mareshine**, a native Android port of **Super Mario Sunshine** built from the Super Mario Sunshine decompilation (a fork of jbcgames/sms-android, with features from chasem-dev's PC port). It runs on OpenXR and was tested on Quest 3. This listing is release **2.4**.

Three ways to play, switched from an in-headset panel (**L3**):
- **Window:** the game behind a framed window in front of you, with a round cut-out so the world can come out toward you.
- **Diorama:** the level as a tabletop model, inside a bubble or on a table.
- **Immersive:** you stand in the world, at the size you choose.

**Install type: APK plus your own disc image.** No game data is included.

---

### What you need
1. A **Meta Quest 3** with **Developer Mode** on.
2. Your own **Super Mario Sunshine** disc image: North America, **GMSE01, revision 0**, as an `.iso`. Other languages also need your own European disc (GMSP01).

---

### Step-by-step installation
1. Install `mareshine-2.4.apk` from the [release page](https://github.com/Trastorillo/mareshinequest/releases/tag/v2.4-quest) with SideQuest or `adb install -r`.
2. Copy your `.iso` to the headset (for example to `Download`).
3. Open Mareshine from **Library → Unknown Sources** and pick the disc image in **Settings → Game → Disc image** (or put it in `iso/` inside the data folder). It is checked first.
4. Press **Play**.

### Controls (summary)
- **L3:** settings panel (mode, resolution per mode, refresh rate, reprojection, passthrough).
- **Both grips:** move, turn and resize the window, diorama or world.
- **Left grip + right stick:** move the camera; **right grip + right stick:** world scale and how far it comes out of the window.
- **Right stick up/down:** raise or lower the view in Window and Immersive modes. **R3:** the map.

Updating keeps your saves. HD texture packs and HD cutscenes can be downloaded inside the app.$guide$,
  null
),
(
  'redriver-vr-enhanced',
  'REDRIVER: VR Enhanced (Driver & Driver 2 VR)',
  'zobnin',
  'https://github.com/zobnin',
  'Driver and Driver 2 on the REDRIVER2 engine, standalone on Quest 3 at 72 fps: cockpit view, busier streets. Bring your PS1 discs.',
  'source_port',
  'playable_beta',
  'https://questports-media.questports.workers.dev/covers/redriver-vr-enhanced.jpg',
  'FafBt4-Owts',
  array['Quest 3'],
  array['Seated', 'Smooth Locomotion'],
  true,
  '/sdcard/Download/',
  'https://en.wikipedia.org/wiki/Driver_2',
  'Requires your own PlayStation disc images of Driver 2 (both discs) and, optionally, Driver (USA)',
  'https://github.com/zobnin/redriver-vr-enhanced/releases/download/v0.3.0/redriver-vr-enhanced-quest3-v0.3.0.apk',
  'GitHub Releases',
  'https://github.com/zobnin/redriver-vr-enhanced',
  'v0.3.0',
  '2026-12-11T08:35:01Z',
  false,
  $guide$### Overview
**REDRIVER: VR Enhanced** is a source port of the PlayStation games **Driver** and **Driver 2**, built on REDRIVER2. It keeps the original vehicle physics, missions, time limits and damage rules, and adds updated graphics, busier streets and VR. On Quest 3 the renderer holds about **72 fps in stereo** while the game logic runs at the original 30 Hz. Both **Undercover** campaigns are playable from start to finish, plus **Take a Ride** and **Driving Games**. This listing is release **v0.3.0**.

In VR you get cockpit, bumper and chase views with head tracking, rear-view mirrors in the cockpit, analogue steering and pedals on the Touch controllers, and haptics for impacts.

**Install type: APK plus your own disc images.** No game data is included.

---

### What you need
1. A **Meta Quest 3** with **Developer Mode** on.
2. Your own **Driver 2** PlayStation disc images (disc 1 and disc 2). Optional: **Driver (USA)** (`SLUS_008.42`) to add the first game.
   The importer reads BIN, IMG and ISO data tracks. A raw Mode 2 BIN or IMG keeps the original movies and recorded dialogue; a 2,048-byte-sector ISO keeps gameplay and music. Extract any archives first.

---

### Step-by-step installation
1. Install `redriver-vr-enhanced-quest3-v0.3.0.apk` from the [release page](https://github.com/zobnin/redriver-vr-enhanced/releases/tag/v0.3.0) with SideQuest or `adb -d install -r`.
2. Copy both Driver 2 disc images (and the Driver USA image, if you have it) into the headset's `Download` folder.
3. Open **REDRIVER: VR ENHANCED** from **Library → Unknown Sources**, choose **Select Driver 2 discs**, open **Downloads** and select the images (together or one at a time, in any order).
4. Once Driver 2 disc 1 is installed, **Select Driver (USA)** becomes available. Importing the first game's cities can take a few minutes.
5. Choose **Play**.

If the system file picker is unavailable, open the app once, copy your images into `Android/media/io.github.opendriver2.quest/Discs` over USB, then press the disc selection button again.

### Updates
At launch the app checks GitHub for a newer release and offers **Update**, **Later** or **Skip this version**. Imported discs and saves are kept.

**Smart traffic** and **Busy streets** (off by default, in Options) can break some missions; turn them off if a mission does not play as expected.$guide$,
  null
),
(
  'timesplitters-future-perfect-vr',
  'TimeSplitters: Future Perfect VR',
  'Yurgil',
  'https://github.com/Yurgil',
  'The Xbox TimeSplitters: Future Perfect recompiled to run standalone on Quest 3 in VR, with tracked weapons. Alpha. Bring your own Xbox copy.',
  'decompilation',
  'in_development',
  'https://questports-media.questports.workers.dev/covers/timesplitters-future-perfect-vr.jpg',
  'yMOOt4O6xBM',
  array['Quest 3'],
  array['Smooth Locomotion', 'Standing'],
  true,
  '/sdcard/Android/data/org.tsfp.quest/files/',
  'https://en.wikipedia.org/wiki/TimeSplitters:_Future_Perfect',
  'Requires your own US Xbox copy of TimeSplitters: Future Perfect (title ID 45410066)',
  'https://github.com/Yurgil/timesplitters-future-perfect-quest3/releases/download/quest-v0.3.110/timesplitters-quest3-release.apk',
  'GitHub Releases',
  'https://github.com/Yurgil/timesplitters-future-perfect-quest3',
  'quest-v0.3.110',
  '2026-11-27T07:10:16Z',
  false,
  $guide$### Overview
**TimeSplitters: Future Perfect VR** is an experimental standalone VR port of the original US Xbox game. The game code is statically recompiled to ARM64 and runs directly on Quest 3 with Vulkan and OpenXR. It builds on TheDoffman's TimeSplitters: Future Perfect PC recompilation. This listing is **alpha 0.3.110-xr**.

You get stereoscopic first-person play with 6DoF head tracking, tracked hands and weapons (including dual-wield), tracked left-hand grenade throws with a trajectory preview, and a wrist-mounted SmartLink map. Menus and some scenes show on a virtual screen. Videos are skipped.

**Alpha status:** the Story menu, profiles, the first mission and scenes in later missions were exercised on Quest 3 in development builds. A full campaign, every Arcade mode and sustained frame rate are not established yet. Quest 3 is the target; a Quest 2 player reported a black screen after Play, and Quest 3S is unverified.

**Install type: APK plus your own game files.** No game data is included.

---

### What you need
1. A **Meta Quest 3** with **Developer Mode** on, a USB cable and ADB or SideQuest.
2. Your own **US Xbox** copy of TimeSplitters: Future Perfect (title ID `45410066`), as an ISO or an extracted game folder.

---

### Step-by-step installation
1. Install `timesplitters-quest3-release.apk` from the [release page](https://github.com/Yurgil/timesplitters-future-perfect-quest3/releases/tag/quest-v0.3.110) with SideQuest or `adb install -r`.
2. Open **TimeSplitters Quest** once to set up its storage.
3. Copy your game, one of two ways:
   - **ISO:** put the `.iso` in `/sdcard/Android/data/org.tsfp.quest/files/` (capital A in `Android`). Reopen the app or press **Refresh**, then press **Import** beside the ISO. Keep room for the ISO plus about 4 GB of extracted files.
   - **Extracted folder:** copy it as `/sdcard/Android/data/org.tsfp.quest/files/game/`, with `default.xbe`, `pak/` and `xmv/` directly inside.
4. Select **Play TimeSplitters**. For a first check, try `Story → 2401 — Time to Split → Normal`.

### Controls (summary)
| Action | Control |
| --- | --- |
| Move | Left stick (relative to where you look) |
| Turn | Right stick left/right (smooth or snap, in VR Options) |
| Next / previous weapon | Right stick up/down |
| Fire | Right trigger |
| Grenade | Hold left trigger, aim with the left controller, release to throw |
| Reload | B |
| Pause | Left Menu button |
| Calibrate hands | Hold both stick clicks for two seconds |

Uninstalling removes the app's saves and its game folder. Back up your profile before installing a build signed with a different key.$guide$,
  null
),
(
  'surgeon-simulator-vr',
  'Surgeon Simulator: Experience Reality VR (Quest Standalone)',
  'lauti8483',
  'https://github.com/lauti8483',
  'The PC VR Surgeon Simulator: Experience Reality running standalone on Quest, with Touch controls and optional hand tracking. Bring your own copy.',
  'source_port',
  'playable_beta',
  'https://questports-media.questports.workers.dev/covers/surgeon-simulator-vr.jpg',
  'yQ4_UE1kZTk',
  array['Quest 2', 'Quest 3', 'Quest 3S'],
  array['Standing', 'Roomscale'],
  true,
  'N/A (select the folder with SSER.exe and SSER_Data in the launcher)',
  'https://store.steampowered.com/app/518920/',
  'Steam',
  'https://github.com/lauti8483/SURGEON-SIMULATOR-QUEST-3-STANDALONE/releases/download/Surgeonsimulator1.3/Surgeon-Simulator-2.2-Quest3-R21.apk',
  'GitHub Releases',
  'https://github.com/lauti8483/SURGEON-SIMULATOR-QUEST-3-STANDALONE',
  'Surgeonsimulator1.3',
  '2026-12-09T19:55:28Z',
  false,
  $guide$### Overview
**Surgeon Simulator: Experience Reality VR** is an unofficial standalone port of **Surgeon Simulator: Experience Reality 2.2** (Bossa Studios) for Meta Quest. It brings the original PC VR game to the headset with no PC, SteamVR, Link or Air Link during play. It keeps the original surgeries, instruments, organs and progression, with OpenXR tracking, Touch controller interaction, restored physics, graphics, monitors, audio and blood effects. Optical hand tracking is available but experimental. This listing is release **Surgeonsimulator1.3** (APK R21), which fixes the brain surgery bug.

**Install type: APK plus your own game files.** You must own the original game; no game files are included. The launcher checks your files before it lets you play.

---

### What you need
1. A **Meta Quest 3, 3S or 2** with **Developer Mode** on (Quest Pro is not verified).
2. Your own installed **Surgeon Simulator: Experience Reality** on a PC (the folder with `SSER.exe` and `SSER_Data`).
3. About 500 MB for the APK, plus room for the game files.

---

### Step-by-step installation
1. Copy your game folder (with `SSER.exe` and `SSER_Data`) to the headset.
2. Install `Surgeon-Simulator-2.2-Quest3-R21.apk` from the [release page](https://github.com/lauti8483/SURGEON-SIMULATOR-QUEST-3-STANDALONE/releases/tag/Surgeonsimulator1.3) with SideQuest or `adb install -r`.
3. Open it from **Library → Unknown Sources** and pick a language (English or Spanish).
4. Select the folder that contains `SSER.exe` and `SSER_Data`.
5. Wait while the launcher verifies the 138 required files, then press **Launch**.

### Known issues
Occasional physics or collision problems, hand-tracking inaccuracies, some graphical differences from the PC version, and frame drops in demanding surgeries. Report problems on GitHub with screenshots or logs.$guide$,
  null
)
on conflict (slug) do nothing;

commit;
