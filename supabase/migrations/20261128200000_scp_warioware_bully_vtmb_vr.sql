-- Add four ports players asked for in port_suggestions:
--   SCP: Containment Breach VR (lauti8483/SCP-CONTAINMENT-BREACH-VR-STANDALONE-ANDROID), package org.scpcb.questvr
--   WarioWare: Twisted! VR (mrchrisster/WarioWareTwistedRecomp), package com.wariowaretwistedrecomp.quest
--   Bully VR (crtx01/BullyVR), package org.dolphinemu.dolphinemu.quest.bully.recover2
--   Vampire: The Masquerade - Bloodlines VR [re:Source] (alex-nax/resource), package diy.resource.vtmb.vulkan
-- Package ids read from the release APKs with scripts/verify-apk-packages.mjs.
--
-- Covers: SteamGridDB 920x430 capsules (grids 876790, 418008, 312339, 633924).
-- Videos: VtMB is a Quest standalone recording (NotAGameAddict); Bully is a VR recording (VirtualizateVR);
-- SCP and WarioWare are 2D footage of the original games (no Quest recording found).
--
-- SCP's repo also publishes a non-VR Android build (tag ANDROID1); the daily sync checks the package id
-- before moving the pinned VR asset, so it stays on the VR build.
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
  'scp-containment-breach-vr',
  'SCP: Containment Breach VR',
  'lauti8483',
  'https://github.com/lauti8483',
  'The original SCP: Containment Breach running natively on Quest 3 in VR, with the game files bundled. Optional hand tracking.',
  'source_port',
  'playable_beta',
  'https://questports-media.questports.workers.dev/covers/scp-containment-breach-vr.png',
  'PNtRQu0TbMU',
  array['Quest 3'],
  array['Smooth Locomotion', 'Standing'],
  true,
  'N/A (game data bundled in the release APK)',
  'https://www.scpcbgame.com/',
  'Free game; files bundled in the APK',
  'https://github.com/lauti8483/SCP-CONTAINMENT-BREACH-VR-STANDALONE-ANDROID/releases/download/VR1/scp-cb-quest3-vr-2.6.apk',
  'GitHub Releases',
  'https://github.com/lauti8483/SCP-CONTAINMENT-BREACH-VR-STANDALONE-ANDROID',
  'VR1',
  '2026-11-21T12:37:45Z',
  false,
  $guide$### Overview
**SCP: Containment Breach VR** is a native Android port of the free horror game SCP: Containment Breach, made for standalone Meta Quest 3 VR. It uses the original game's files and assets, so the gameplay, mechanics and content are the original's. This release (VR standalone 2.6, tag `VR1`) adds hands based on the game's classic model, optional hand tracking, VR comfort settings and crash fixes.

**Install type: APK only.** The game files are bundled in the APK (about 257 MB). Nothing else to copy.

---

### What you need
- A **Meta Quest 3** with **Developer Mode** on.

---

### Step-by-step installation
1. Download `scp-cb-quest3-vr-2.6.apk` from the [release page](https://github.com/lauti8483/SCP-CONTAINMENT-BREACH-VR-STANDALONE-ANDROID/releases/tag/VR1).
2. Install it with SideQuest or `adb install -r`, or from the Quest browser and Files app.
3. Open it from **Library → Unknown Sources**.

The same repository also publishes a flat (non-VR) Android build under the `ANDROID` tags. For the headset, use the `VR` release.$guide$,
  null
),
(
  'warioware-twisted-vr',
  'WarioWare: Twisted! VR',
  'mrchrisster',
  'https://github.com/mrchrisster',
  'The GBA WarioWare: Twisted! recompiled for Quest 3: twist your wrist for the gyro, with 3D layered depth. Bring your own ROM.',
  'decompilation',
  'playable_beta',
  'https://questports-media.questports.workers.dev/covers/warioware-twisted-vr.png',
  '3Cu7EEq8p5U',
  array['Quest 3', 'Quest 3S'],
  array['Seated', 'Virtual Screen (stereo 3D)', 'Mixed Reality (passthrough)'],
  true,
  '/sdcard/Download/',
  'https://en.wikipedia.org/wiki/WarioWare:_Twisted!',
  'Requires your own WarioWare: Twisted! (USA) GBA ROM',
  'https://github.com/mrchrisster/WarioWareTwistedRecomp/releases/download/v0.2.0-quest/warioware_twisted-quest-release.apk',
  'GitHub Releases',
  'https://github.com/mrchrisster/WarioWareTwistedRecomp',
  'v0.2.0-quest',
  '2026-11-20T16:23:01Z',
  false,
  $guide$### Overview
**WarioWare: Twisted! VR** is a static recompilation of the Game Boy Advance game for Meta Quest 3 / 3S (OpenXR). The cartridge's gyroscope is your wrist: twist the Touch controller to play the microgames. The GBA picture is split into five depth planes for a 3D layered look, in passthrough or a dark room. It is an experimental preview (v0.2.0-quest).

**Install type: APK plus your own ROM.** No game or BIOS is included, and no GBA BIOS is needed on Quest.

---

### What you need
1. A **Meta Quest 3 or 3S** with **Developer Mode** on.
2. Your own **WarioWare - Twisted! (USA).gba** ROM (16 MiB, SHA-1 `f0102d0d6f7596fe853d5d0a94682718278e083a`).

---

### Step-by-step installation
1. Install `warioware_twisted-quest-release.apk` from the [release page](https://github.com/mrchrisster/WarioWareTwistedRecomp/releases/tag/v0.2.0-quest) with SideQuest or `adb install -r`.
2. Put the ROM on the headset, for example in `/sdcard/Download/`.
3. On first launch, press **Select ROM** and pick it, then **Play**. Later launches go straight into VR.

### Controls (summary)
| Action | Control |
| --- | --- |
| Gyroscope | Twist the active wrist (right hand by default) |
| GBA A / B | A or right trigger / B |
| GBA L / R | Left trigger or left grip / right grip |
| Start / Select | X / Y |
| Options menu (pauses) | Left Menu button |
| Recenter | Right thumbstick click |
| Move or resize the screen | Hold both grips |$guide$,
  null
),
(
  'bully-vr',
  'Bully VR',
  'crtx01',
  'https://github.com/crtx01',
  'Bully: Scholarship Edition in first-person VR on standalone Quest, with tracked hands and gesture punches. Pre-alpha. Bring your own Wii disc.',
  'emulator',
  'in_development',
  'https://questports-media.questports.workers.dev/covers/bully-vr.jpg',
  'HvTG2WS-X-Q',
  array['Quest 3'],
  array['Smooth Locomotion', 'Standing'],
  true,
  '/sdcard/Bully VR/',
  'https://en.wikipedia.org/wiki/Bully_(video_game)',
  'Requires your own US Wii disc image of Bully: Scholarship Edition (RB7E54)',
  'https://github.com/crtx01/BullyVR/releases/download/v0.0.1-r40/BullyVR-RecoveryPlus-r40.apk',
  'GitHub Releases',
  'https://github.com/crtx01/BullyVR',
  'v0.0.1-r40',
  '2026-11-24T17:26:44Z',
  false,
  $guide$### Overview
**Bully VR** is an experimental Quest adaptation of Bully: Scholarship Edition, built on a Dolphin-based Quest build. It adds tracked VR hands, gesture punches, head-oriented movement, VR menus and equipment controls. The current test build is **Recovery+ r40** (24 November 2026), a pre-alpha: full campaign compatibility and crash-free play are not established yet.

**Install type: APK plus your own disc image.** No game disc is included.

---

### What you need
1. A **Meta Quest 3** with **Developer Mode** on.
2. Your own **US Wii** disc image of **Bully: Scholarship Edition (RB7E54)**.

---

### Step-by-step installation
1. Install `BullyVR-RecoveryPlus-r40.apk` from the [release page](https://github.com/crtx01/BullyVR/releases/tag/v0.0.1-r40) with SideQuest or `adb install -r`.
2. Make a folder named **Bully VR** on the headset (for example `/sdcard/Bully VR/`) and put your disc image in it.
3. Open **BullyVR Recovery+** from **Library → Unknown Sources**.
4. Use **Add Games / Add folder** and select the **Bully VR** folder.

VR menus start in English; Portuguese is available in the settings. Updating over an install signed with the same key keeps your saves.

### Reporting problems
Open a GitHub issue with the build, your Quest model, what you did and the crash log.$guide$,
  null
),
(
  'vtmb-resource-vr',
  'Vampire: The Masquerade – Bloodlines VR [re:Source]',
  'alex.nax',
  'https://github.com/alex-nax',
  'Bloodlines (2004) on a replacement engine, standalone on Quest: melee and guns in your hands, world-space dialogue. Bring your Steam or GOG copy.',
  'engine_recreation',
  'playable_beta',
  'https://questports-media.questports.workers.dev/covers/vtmb-resource-vr.png',
  '7ybdeXu4RSQ',
  array['Quest 3', 'Quest 3S'],
  array['Smooth Locomotion', 'Standing'],
  true,
  '/sdcard/vtmb/',
  'https://store.steampowered.com/app/2600/',
  'Steam',
  'https://github.com/alex-nax/resource/releases/download/v0.1.2/vtmb-re_source-0-1-2.apk',
  'GitHub Releases',
  'https://github.com/alex-nax/resource',
  'v0.1.2',
  '2026-11-06T18:32:50Z',
  false,
  $guide$### Overview
**VtMB VR [re:Source]** is a replacement engine for **Vampire: The Masquerade - Bloodlines (2004)** that plays the original game in VR, standalone on Meta Quest. It runs the original maps, characters, dialogue and quests from your own copy, with melee and guns in your hands and world-space dialogue and menus. This is an early release (Quest v0.1.2); read the project's known limitations before playing.

**Install type: APK plus your own game files and the Unofficial Patch pack.** You need a legal copy of the original game from [Steam](https://store.steampowered.com/app/2600/) or [GOG](https://www.gog.com/en/game/vampire_the_masquerade_bloodlines), installed on a computer. Bloodlines 2 cannot supply these files.

---

### What you need
1. A Meta Quest with **Developer Mode** on, a USB cable and SideQuest on your computer.
2. Your installed Bloodlines (2004) from Steam or GOG.
3. From the [release page](https://github.com/alex-nax/resource/releases): the Quest APK (`vtmb-re_source-0-1-2.apk`) and the Unofficial Patch ZIP (by Werner Spahl, Wesp5).

---

### Step-by-step installation
1. Install the APK with SideQuest.
2. Launch **VtMB VR [re:Source]** once from **Unknown Sources**, choose **Allow game file access** and enable it, so the app creates `/sdcard/vtmb`. Then close the app.
3. Extract the patch ZIP on your computer. It contains a `vtmb` folder.
4. Copy your game's whole `Vampire` folder into that extracted `vtmb` folder, next to `Unofficial_Patch`.
5. With SideQuest's file manager, copy `Vampire`, `Unofficial_Patch`, `credits` and `pack.json` into `/sdcard/vtmb` on the headset.
6. Reopen the app to play.

On Windows, the project's Companion app can do these steps over USB.

### Troubleshooting
If the setup screen stays, check that `Vampire/pack000.vpk` is directly inside `/sdcard/vtmb/Vampire`, that file access is allowed, and that there is no nested `vtmb/vtmb` folder. Updating from 0.1.1: install the new APK over the old one (do not uninstall first, or you lose saves), launch once, then copy the new pack.$guide$,
  null
)
on conflict (slug) do nothing;

commit;
