-- Ten new ports:
--   Mafia VR (zobnin/mafia-vr) v0.4.0, package io.github.thefamilia.quest
--   TimeSplitters 2 VR (koolandfresh/TimeSplitters-2-VR) v1.3.0, package org.ts2vr.timesplitters2
--   S.T.A.L.K.E.R.: Call of Pripyat VR (zondy1i/stalker-cop-vr-quest) v0.1.0-alpha.3, package org.openxray
--   FlatOut 2 VR (zobnin/flatout2-vr) v0.5.0, package io.github.flatout2.quest
--   MiSide VR (MitaXR) (alferiko/mitaxr-releases) v0.6.4, package com.miside.quest
--   Star Wars Episode I: Racer VR (N64) (GameOrDie007/Star-Wars-Episode-I-Racer-N64) v1.0.4, package net.gameordie.swe1rn64
--   Star Wars Battlefront 1 & 2 VR (SgtBilko76/openbf-vr) v0.1.2-beta, package com.bilko.openbfvr
--   R.E.P.O. VR (Dobutsu/repo-quest-vr) v1.5.4, package io.repoxr.quest
--   PEAK VR (Dobutsu/peak-quest-vr) v0.1.5, package io.peakvr.quest
--   Lethal Company VR (Dobutsu/lc-quest-vr) v0.1.5, package io.lcvr.quest
-- Package ids of the APKs read with scripts/verify-apk-packages.mjs. R.E.P.O., PEAK and Lethal Company ship no APK:
-- their ids come from PackageName in unity-tools/Editor/QuestBuild.cs of each repo.
--
-- Covers: SteamGridDB 920x430 grids 562270 (mafia-vr), 872818 (timesplitters-2-vr), 26921 (stalker-cop-vr), 262519 (flatout-2-vr), 524972 (miside-vr), 714416 (star-wars-racer-n64-vr), 589541 (battlefront-1-2-vr), 557528 (repo-vr), 620695 (peak-vr), 411358 (lethal-company-vr).
-- Videos:
--   mafia-vr: CTaIG-TLXQU, Quest recording of this port, NotAGameAddict
--   timesplitters-2-vr: 24HWY3KSzQ8, Quest recording of this port, NotAGameAddict
--   stalker-cop-vr: yuTYcwIKZzk, Quest recording of this port, NotAGameAddict
--   flatout-2-vr: i9d1CuZZBIE, Quest recording of this port, NotAGameAddict
--   miside-vr: gbd-mDPTyoo, Quest recording of this port, NotAGameAddict
--   star-wars-racer-n64-vr: EWRR0f61lsI, Quest standalone recording of the N64 version, Press start to begin
--   battlefront-1-2-vr: cWYcW9Vv6Pw, Native Quest recording from Port Royale, the author's project
--   repo-vr: 1UbvQu4OxRY, RepoXR standalone on a Quest 3, EVERYDAY VR Gameplay
--   peak-vr: x0ymnQ6F740, PC VR footage of the PeakVR mod this port is based on, FastLawyer; no Quest recording found
--   lethal-company-vr: m7WGpI4Q8Q0, LCVR release trailer by DaXcess (PC VR mod this port is based on); no Quest recording found
--
-- Apply in the Supabase SQL editor after merge.

begin;

insert into public.ports (
  slug, title, developer, developer_url, short_description, category, status, cover_image_url, youtube_video_id, supported_hardware, locomotion_types, has_6dof_controls, internal_storage_path, base_game_url, base_game_store, port_download_url, port_download_source, github_url, latest_version, last_github_update, featured, installation_guide, troubleshooting_notes
) values
(
  'mafia-vr',
  'Mafia VR',
  'zobnin',
  'https://github.com/zobnin',
  'Mafia: The City of Lost Heaven (2002) running natively on Quest, start to finish: first or third person on foot, and a cockpit view with your hands on the wheel. Bring your own Steam copy.',
  'decompilation',
  'playable_beta',
  'https://questports-media.questports.workers.dev/covers/mafia-vr.png',
  'CTaIG-TLXQU',
  array['Quest 2', 'Quest 3', 'Quest 3S']::text[],
  array['Smooth Locomotion', 'Snap Turn', 'Seated']::text[],
  true,
  '/sdcard/Download/',
  'https://en.wikipedia.org/wiki/Mafia_(video_game)',
  'Requires your own copy (Steam, Mafia 1.2)',
  'https://github.com/zobnin/mafia-vr/releases/download/v0.4.0/TheFamilia-Quest-v0.4.0-arm64-v8a.apk',
  'GitHub Releases',
  'https://github.com/zobnin/mafia-vr',
  'v0.4.0',
  '2026-12-22T07:33:28Z',
  false,
  $guide$### Overview
**Mafia VR** brings **Mafia: The City of Lost Heaven** (Illusion Softworks, 2002) to Meta Quest as a native standalone game. Walk Lost Heaven in first or third person, aim with the right controller, and drive from a cockpit view with your hands on the wheel. The author reports that the game can be finished from start to end. This listing is release **v0.4.0**.

> [!NOTE]
> On a Quest 3 it runs at 72 FPS most of the time, and drops to around 50 at night and in heavy traffic.

**Install type: APK plus your own game files.** The app imports the files on the headset; no PC tool has to convert anything.

---

### What you need
1. A Meta Quest 2 or 3 with **Developer Mode** on.
2. Your own **Steam** copy of **Mafia 1.2**. Disc images and store installers are not supported.
3. About 3 GB free on the headset, plus the size of the copy you import.

---

### Step-by-step installation
1. Install `TheFamilia-Quest-v0.4.0-arm64-v8a.apk` from the [release page](https://github.com/zobnin/mafia-vr/releases/tag/v0.4.0) with SideQuest or `adb install -r`.
2. Copy the installed Mafia folder from your PC, or one ZIP of it, to `Download` on the headset.
3. Open **Mafia VR** from **Library → Unknown Sources**. Select **Choose ZIP** or **Choose folder** and pick your copy.
4. When the import finishes, select **Play in VR**. You can then delete the copy in `Download`.

If the picker cannot read your copy, put it in `Android/media/io.github.thefamilia.quest/Import/` instead.

### Updates and saves
The app checks for new versions itself. Install updates over the old version. Saves are in `Android/data/io.github.thefamilia.quest/files/userdata`; uninstalling the app removes them.$guide$,
  'Only the Steam release, version 1.2, is supported. If the import fails, check that you copied the whole installed folder and that the headset has at least 3 GB free besides the copy.'
),
(
  'timesplitters-2-vr',
  'TimeSplitters 2 VR',
  'koolandfresh',
  'https://github.com/koolandfresh',
  'TimeSplitters 2, statically recompiled from the Xbox version, in full VR on Quest: motion-controlled and dual-wielded guns, room-scale movement, story, arcade, Map Maker and online play. Bring your own USA disc.',
  'decompilation',
  'playable_beta',
  'https://questports-media.questports.workers.dev/covers/timesplitters-2-vr.jpg',
  '24HWY3KSzQ8',
  array['Quest 2', 'Quest 3', 'Quest 3S']::text[],
  array['Smooth Locomotion', 'Roomscale', 'Standing']::text[],
  true,
  '/sdcard/Download/',
  'https://en.wikipedia.org/wiki/TimeSplitters_2',
  'Requires your own copy (Xbox, USA, .iso or extracted folder)',
  'https://github.com/koolandfresh/TimeSplitters-2-VR/releases/download/v1.3.0/ts2vr-1.3.0.apk',
  'GitHub Releases',
  'https://github.com/koolandfresh/TimeSplitters-2-VR',
  'v1.3.0',
  '2026-12-19T13:13:30Z',
  false,
  $guide$### Overview
**TimeSplitters 2 VR** is a full VR version of **TimeSplitters 2** (Free Radical Design, 2002), built on split2-recomp, a static recompilation of the Xbox game. Guns follow your hands, with dual wielding, gun melee and punching, and you can move around in room scale. It has the story and arcade modes, a Map Maker randomizer, online multiplayer by IP (Quest and PC players together) and up to 120 Hz on Quest 3. This listing is release **v1.3.0**.

**Install type: APK plus your own disc image.** The app builds the game from your copy on the headset; no PC tool has to convert anything.

---

### What you need
1. A Meta Quest with **Developer Mode** on. Tested mainly on Quest 3; Quest 2 works too.
2. Your own **USA Xbox** copy of TimeSplitters 2, as a disc image (`.iso`) or a folder with the disc's files. The PAL release is not supported.

---

### Step-by-step installation
1. Install `ts2vr-1.3.0.apk` from the [release page](https://github.com/koolandfresh/TimeSplitters-2-VR/releases/tag/v1.3.0) with SideQuest or `adb install -r ts2vr-1.3.0.apk`.
2. Copy your `.iso` or the extracted folder to `Download` on the headset.
3. Open **TimeSplitters 2 VR** from **Library → Unknown Sources**, allow file access and pick your copy.
4. The first start builds the game on the headset and takes a few minutes. Later starts are quick.

### Playing
Click **both sticks** together to open the VR menu: comfort, graphics, refresh rate, cheats, and save backup and restore.

### Checking your copy
The app checks `default.xbe` on the disc. The supported file has SHA-1 `3ec95fe3ae9e7794d83a5b489ad8583f352e0c18`. The hash of the `.iso` itself can differ between good dumps.$guide$,
  'Only the USA Xbox release works. If your copy is refused, extract the disc and compare the SHA-1 of default.xbe with the one in the guide.'
),
(
  'stalker-cop-vr',
  'S.T.A.L.K.E.R.: Call of Pripyat VR',
  'zondy1i',
  'https://github.com/zondy1i',
  'Explore the Zone in standalone VR: a PDA on your forearm, weapons on your belt and manual reloading. An early OpenXRay-based Quest port that needs your own classic Call of Pripyat.',
  'source_port',
  'in_development',
  'https://questports-media.questports.workers.dev/covers/stalker-cop-vr.png',
  'yuTYcwIKZzk',
  array['Quest 2', 'Quest 3', 'Quest 3S']::text[],
  array['Smooth Locomotion', 'Snap Turn', 'Standing']::text[],
  true,
  '/sdcard/Download/',
  'https://en.wikipedia.org/wiki/S.T.A.L.K.E.R.:_Call_of_Pripyat',
  'Requires your own copy (Steam or GOG, classic edition 1.6.02)',
  'https://github.com/zondy1i/stalker-cop-vr-quest/releases/download/v0.1.0-alpha.3/CoPVR-Quest-Alpha3.apk',
  'GitHub Releases',
  'https://github.com/zondy1i/stalker-cop-vr-quest',
  'v0.1.0-alpha.3',
  '2026-12-20T18:15:11Z',
  false,
  $guide$### Overview
**S.T.A.L.K.E.R. CoP VR** runs **S.T.A.L.K.E.R.: Call of Pripyat** (GSC Game World, 2009) on the headset itself. You check the PDA on your forearm, draw weapons from your belt and reload them with your own hands. This listing is release **v0.1.0-alpha.3**.

> [!WARNING]
> **Early test build.** Expect frame drops, freezes, visual glitches and occasional crashes. The author has tested on a Quest 3S.

**Install type: APK plus your own game files.** The launcher can download them from your Steam or GOG library, or you copy them from a PC.

---

### What you need
1. A Meta Quest with **Developer Mode** on.
2. Your own copy of **S.T.A.L.K.E.R.: Call of Pripyat 1.6.02**, the **classic edition**, on Steam or GOG.

---

### Step-by-step installation
1. Install `CoPVR-Quest-Alpha3.apk` from the [release page](https://github.com/zondy1i/stalker-cop-vr-quest/releases/tag/v0.1.0-alpha.3) with SideQuest or `adb install -r CoPVR-Quest-Alpha3.apk`. Updating from Alpha 1 or 2: install over it and keep your game folder.
2. Open **S.T.A.L.K.E.R. CoP VR** from **Library → Unknown Sources**, select **Allow access** and grant file access.
3. Get the game files in one of two ways:
   - **From a PC:** copy the complete game folder over USB to `Download` or to the top level of the headset's storage. If the launcher does not find it, use **Choose folder** and pick the folder that has `fsgame.ltx`, `resources` and `levels`.
   - **On the headset:** under **Install from library** choose **Steam** or **GOG**, select **Install or verify game** and sign in to the account that owns the classic edition. Keep the launcher open until it finishes.
4. Select **Play in VR**. The launcher adds the VR files itself.

### Recommended settings
Choose **Balanced**, set the refresh rate to **72 Hz** and turn **ASW** on. Switch to **Performance** if open areas run slowly. Turning can be **Snap 30°** or **Smooth**.$guide$,
  'Use the classic edition, version 1.6.02. If the game folder is not found, choose the folder that directly contains fsgame.ltx, resources and levels. Report crashes on GitHub with your Quest model and graphics preset.'
),
(
  'flatout-2-vr',
  'FlatOut 2 VR',
  'zobnin',
  'https://github.com/zobnin',
  'FlatOut 2 running natively on Quest: races, destruction derbies and stunt events in stereo 3D, with a driver''s seat view and dashboard instruments. Bring your own Steam or GOG copy.',
  'decompilation',
  'in_development',
  'https://questports-media.questports.workers.dev/covers/flatout-2-vr.png',
  'i9d1CuZZBIE',
  array['Quest 2', 'Quest 3', 'Quest 3S']::text[],
  array['Seated']::text[],
  false,
  '/sdcard/Download/',
  'https://en.wikipedia.org/wiki/FlatOut_2',
  'Requires your own copy (Steam or GOG, PC)',
  'https://github.com/zobnin/flatout2-vr/releases/download/v0.5.0/FlatOut2-VR-v0.5.0-arm64-v8a.apk',
  'GitHub Releases',
  'https://github.com/zobnin/flatout2-vr',
  'v0.5.0',
  '2026-12-23T09:55:09Z',
  false,
  $guide$### Overview
**FlatOut 2 VR** runs **FlatOut 2** (Bugbear, 2006) on Meta Quest without a PC. The original game handles the racing, damage and physics; the port adds stereo 3D, head tracking and Touch controls. Press **X** to change the camera, including the driver's seat, where the speedometer, position and lap counter sit on the dashboard. This listing is release **v0.5.0**.

> [!NOTE]
> **Experimental.** The game's videos do not play.

**Install type: APK plus your own game files.** The app checks and imports them on the headset; no PC tool has to convert anything.

---

### What you need
1. A Meta Quest 2 or 3 with **Developer Mode** on, and both Touch controllers.
2. Your own PC copy of **FlatOut 2**, one of these:
   - the installed **Steam** folder (build 26563770), or a ZIP of it;
   - the **GOG** installer file `setup_flatout_2_1.0_(26697)-1.bin`, or the installed GOG folder.
3. About 3.6 GB free on the headset.

---

### Step-by-step installation
1. Install `FlatOut2-VR-v0.5.0-arm64-v8a.apk` from the [release page](https://github.com/zobnin/flatout2-vr/releases/tag/v0.5.0) with SideQuest or `adb install -r`.
2. Copy your FlatOut 2 folder, ZIP or GOG `.bin` to `Download` on the headset.
3. Open **FlatOut 2 VR** from **Library → Unknown Sources**. Select **Choose folder** or **Choose BIN or ZIP** and pick your copy.
4. Wait for the check to finish, then select **Play in VR**.

### Playing
The triggers are throttle and brake, and the left menu button pauses. Remap actions in **Options → Configure Controls**. Install updates over the old version to keep your career.$guide$,
  'If your copy is refused, compare it with the supported versions in the guide: Steam build 26563770 or the GOG 1.0 (26697) release.'
),
(
  'miside-vr',
  'MiSide VR (MitaXR)',
  'alferiko',
  'https://github.com/alferiko',
  'MiSide in standalone VR on Quest: explore Mita''s rooms, pick up and throw objects with your hands, and play seated or standing. Needs MiSide on Steam.',
  'source_port',
  'playable_beta',
  'https://questports-media.questports.workers.dev/covers/miside-vr.png',
  'gbd-mDPTyoo',
  array['Quest 2', 'Quest 3', 'Quest 3S', 'Quest Pro']::text[],
  array['Smooth Locomotion', 'Snap Turn', 'Standing', 'Seated']::text[],
  true,
  '/sdcard/mitaxr/',
  'https://en.wikipedia.org/wiki/MiSide',
  'Requires your own copy (Steam)',
  'https://github.com/alferiko/mitaxr-releases/releases/download/v0.6.4/MitaXR-0.6.4.apk',
  'GitHub Releases',
  'https://github.com/alferiko/mitaxr-releases',
  'v0.6.4',
  '2026-12-16T20:40:43Z',
  false,
  $guide$### Overview
**MitaXR** is an unofficial standalone VR port of **MiSide** (AIHASTO, 2024). The game runs on the headset without a PC. You lean in for a closer look, point the flashlight with your hand, and pick up, open and throw things around Mita's rooms. This listing is release **v0.6.4**.

> [!NOTE]
> Quest 3 is the main headset. The author has only checked the Quest 2, 3S and Pro profiles on a desktop, not on the headsets.

**Install type: APK plus your own game files.** The app downloads them from your Steam account, or you prepare them on a PC. The app's source code is not public.

---

### What you need
1. A Meta Quest with **Developer Mode** on.
2. **MiSide** on your own Steam account.
3. To prepare the files on a PC instead: Windows or Linux, MiSide build **19029065** installed, and 5 GB free.

---

### Step-by-step installation
1. Install `MitaXR-0.6.4.apk` from the [release page](https://github.com/alferiko/mitaxr-releases/releases/tag/v0.6.4) with SideQuest or `adb install -r MitaXR-0.6.4.apk`. Install over an earlier version to update.
2. Open **MitaXR** from **Library → Unknown Sources** and allow file access.
3. Sign in to the Steam account that owns MiSide. The app downloads and prepares the files.
4. Choose **Play MitaXR**.

### Without signing in on the headset
1. Get **MitaXR Cache Builder** from its [release page](https://github.com/alferiko/mitaxr-releases/releases/tag/cache-builder-0.6.2) and run it on the PC where MiSide is installed.
2. Extract the `mitaxr.zip` it makes and copy the whole `mitaxr` folder, with its two hidden `.tsv` files, to the root of the headset's storage. `/sdcard/mitaxr/Data/Version.txt` must exist.
3. Open MitaXR, allow file access and let it prepare the scenes.

### Playing
Hold both thumbsticks down for about a second to calibrate your height. Smooth or snap turning is under **Controls** in the launcher.$guide$,
  'The Cache Builder only accepts MiSide build 19029065. With another build, use the download inside the app.'
),
(
  'star-wars-racer-n64-vr',
  'Star Wars Episode I: Racer VR (N64)',
  'Game Or Die',
  'https://github.com/GameOrDie007',
  'The Nintendo 64 Star Wars Episode I: Racer as a native Quest 3 game, with the podrace all around you. A reconstruction of the game''s code, not an emulator. Bring your own USA cartridge file.',
  'decompilation',
  'playable_beta',
  'https://questports-media.questports.workers.dev/covers/star-wars-racer-n64-vr.png',
  'EWRR0f61lsI',
  array['Quest 3']::text[],
  array['Seated']::text[],
  false,
  '/sdcard/Android/data/net.gameordie.swe1rn64/files/',
  'https://en.wikipedia.org/wiki/Star_Wars_Episode_I:_Racer',
  'Requires your own copy (Nintendo 64, USA cartridge file)',
  'https://github.com/GameOrDie007/Star-Wars-Episode-I-Racer-N64/releases/download/v1.0.4/SWE1R-N64-1.0.4-Quest.zip',
  'GitHub Releases',
  'https://github.com/GameOrDie007/Star-Wars-Episode-I-Racer-N64',
  'v1.0.4',
  '2026-11-25T15:40:15Z',
  false,
  $guide$### Overview
**Star Wars Episode I: Racer (N64)** is the Nintendo 64 podracing game as a native program for Quest 3. It is built from Game Or Die's own reconstruction of the game's code, so there is no emulator. This listing is release **v1.0.4**.

**Install type: APK plus your own cartridge file.** Nothing of the game is in the download. The port is free to install and play, but its source code is not public.

---

### What you need
1. A Meta Quest 3 with **Developer Mode** on.
2. Your own cartridge file of **Star Wars Episode I: Racer** for Nintendo 64: **USA, first release**, as `.z64`, `.n64` or `.v64` (or a `.zip` with it inside).
3. A Windows PC and a USB cable for the author's installer.

---

### Step-by-step installation
1. Download `SWE1R-N64-1.0.4-Quest.zip` from the [release page](https://github.com/GameOrDie007/Star-Wars-Episode-I-Racer-N64/releases/tag/v1.0.4) and unzip it.
2. Put your cartridge file in the same folder. Connect the headset by USB and accept **Allow USB debugging**.
3. Run `Setup.bat`. It checks the cartridge file, installs the app and copies the file to the headset.
4. Open **SWE1R N64** from **Library → Unknown Sources**.

The release also has a one-window Windows installer: choose **Quest 3**, then **INSTALL**.

### Copying the file by hand
If the app is already installed, copy your cartridge file to `Android/data/net.gameordie.swe1rn64/files/` on the headset over USB.$guide$,
  'Only the first USA release of the cartridge works. If the app does not find the game, run Setup.bat from the Quest zip: it checks the file and copies it to the right folder.'
),
(
  'battlefront-1-2-vr',
  'Star Wars Battlefront 1 & 2 VR',
  'SgtBilko76',
  'https://github.com/SgtBilko76',
  'The classic Star Wars Battlefront (2004) and Battlefront II (2005) in one native Quest app on the OpenBF engine: 34 ground maps in Instant Action. Needs your own copies of both games and a PC to prepare them.',
  'engine_recreation',
  'playable_beta',
  'https://questports-media.questports.workers.dev/covers/battlefront-1-2-vr.jpg',
  'cWYcW9Vv6Pw',
  array['Quest 2', 'Quest 3', 'Quest 3S', 'Quest Pro']::text[],
  array['Smooth Locomotion', 'Snap Turn', 'Standing']::text[],
  true,
  '/sdcard/Android/data/com.bilko.openbfvr/files/',
  'https://en.wikipedia.org/wiki/Star_Wars:_Battlefront_II_(2005_video_game)',
  'Requires your own copies of both games (PS2 or Xbox discs, or PC installs)',
  'https://github.com/SgtBilko76/openbf-vr/releases/tag/v0.1.2-beta',
  'GitHub Releases',
  'https://github.com/SgtBilko76/openbf-vr',
  'v0.1.2-beta',
  '2026-12-04T22:20:51Z',
  false,
  $guide$### Overview
**Battlefront 1 & 2 VR** puts the original **Star Wars Battlefront** (2004) and **Star Wars Battlefront II** (2005) in one native Quest app, built on OpenBF, a recreation of the engine. You play 34 ground maps in Instant Action. Space battles are disabled in this build. This listing is release **v0.1.2-beta**.

> [!NOTE]
> **Beta.** The author has tested it on a Quest 3 with the PS2 discs.

**Install type: prepared on your PC.** An installer turns your copies of the two games into one game file and copies it to the headset over USB. The project ships no game files.

---

### What you need
1. A Meta Quest 2, 3, 3S or Pro with **Developer Mode** on, a USB cable, and about 9 GB free on the headset.
2. Your own copies of **both** games: PS2 or Xbox discs, or PC installs of the classic versions.
3. A PC with about **30 GB** free. The one-click installer is for Windows; Linux and macOS use manual commands.

---

### Step-by-step installation
1. Download `Install-Battlefront-VR.bat` from the [release page](https://github.com/SgtBilko76/openbf-vr/releases/tag/v0.1.2-beta) and put it in a folder with your copies of both games.
2. Connect the headset by USB, put it on and accept **Allow USB debugging**.
3. Run `Install-Battlefront-VR.bat`. It builds the game file (15 to 30 minutes), installs the app and copies the data.
4. Put the headset on, then open **Battlefront 1+2 VR** from **Library → Unknown Sources**. The game does not start while the headset is off your face.

On Linux or macOS, follow the manual steps in the project's [Quest guide](https://github.com/SgtBilko76/openbf-vr/blob/HEAD/README-QUEST.md): build the data with `pack.py`, install the APK, then send the data with `push_data.py`.

The game data stays in `Android/data/com.bilko.openbfvr/files/`. Uninstalling the app removes it.$guide$,
  'The APK alone does not start a game: run the installer first, with copies of both games. Space battles are disabled in this build.'
),
(
  'repo-vr',
  'R.E.P.O. VR',
  'Dobutsu',
  'https://github.com/Dobutsu',
  'R.E.P.O. on the headset itself, with RepoXR''s motion controls and physical grabbing. Play solo or join friends on PC. Built on your computer from your own Steam copy.',
  'source_port',
  'playable_beta',
  'https://questports-media.questports.workers.dev/covers/repo-vr.png',
  '1UbvQu4OxRY',
  array['Quest 2', 'Quest 3', 'Quest 3S']::text[],
  array['Smooth Locomotion', 'Standing']::text[],
  true,
  'N/A (RepoQuestBuilder on your PC builds and installs the game)',
  'https://store.steampowered.com/app/3241660/REPO/',
  'Requires your own copy (Steam)',
  'https://github.com/Dobutsu/repo-quest-vr/releases/tag/v1.5.4',
  'GitHub Releases',
  'https://github.com/Dobutsu/repo-quest-vr',
  'v1.5.4',
  '2026-12-22T14:25:50Z',
  false,
  $guide$### Overview
**R.E.P.O. VR** runs **R.E.P.O.** (semiwork) standalone on Meta Quest. All of the VR comes from **RepoXR** by DaXcess: head and hand tracking, VR menus and the physical grabbing. This project makes it run on the headset. Singleplayer, saves and joining friends on PC work, with voice chat; hosting from the headset is not reliable yet. This listing is release **v1.5.4**.

> [!WARNING]
> **Playing online uses an unofficial Steam client.** You sign in to Steam inside the headset, and Steam's Subscriber Agreement does not allow third-party clients. The author calls the risk to your account small but real. Singleplayer works without signing in.

**Install type: built on your PC.** RepoQuestBuilder makes the app on your computer from your own Steam copy of R.E.P.O. and installs it over USB. The project ships no game files.

---

### What you need
1. A Meta Quest 2 or 3 with **Developer Mode** on, and a USB cable. The author expects the 3S to behave the same; Quest Pro is untested.
2. Your own copy of **R.E.P.O.** on Steam, version **0.5.4**.
3. Windows 10/11 (64-bit) or a Mac with Apple Silicon, 16 GB of RAM and about **60 GB** free.
4. A free Unity account.

---

### Step-by-step installation
1. Download **RepoQuestBuilder** for your computer from the [release page](https://github.com/Dobutsu/repo-quest-vr/releases/tag/v1.5.4), unzip it and read its `README.txt` (`README-mac.txt` on a Mac).
2. Connect the headset by USB and accept **Allow USB debugging**.
3. Start the builder. It finds your game and downloads the tools it needs. The first build takes 1 to 1.5 hours on a fast computer and 3 to 5 hours on a slower one.
4. The builder installs the game. Open it from **Library → Unknown Sources**.

**Do not share the APK.** It contains the game's files.

### Playing
**VR Settings → Rendering** has a Performance mode (72 frames per second) and a Quality mode (Application SpaceWarp). Report problems to this project, not to RepoXR.$guide$,
  'The builder must match your game version: v1.5.4 is for R.E.P.O. 0.5.4. Report problems on this project''s GitHub, not to RepoXR.'
),
(
  'peak-vr',
  'PEAK VR',
  'Dobutsu',
  'https://github.com/Dobutsu',
  'Climb PEAK by hand on the headset itself, alone or with friends on PC. Based on the PeakVR mod and built on your computer from your own Steam copy.',
  'source_port',
  'in_development',
  'https://questports-media.questports.workers.dev/covers/peak-vr.png',
  'x0ymnQ6F740',
  array['Quest 3', 'Quest 3S']::text[],
  array['Smooth Locomotion', 'Standing']::text[],
  true,
  'N/A (PeakQuestBuilder on your PC builds and installs the game)',
  'https://store.steampowered.com/app/3527290/PEAK/',
  'Requires your own copy (Steam)',
  'https://github.com/Dobutsu/peak-quest-vr/releases/tag/v0.1.5',
  'GitHub Releases',
  'https://github.com/Dobutsu/peak-quest-vr',
  'v0.1.5',
  '2026-12-21T16:18:33Z',
  false,
  $guide$### Overview
**PEAK VR** runs **PEAK** (Aggro Crab and Landfall) standalone on Meta Quest. The VR comes from **PeakVR** by Andrey04o: climbing walls, ropes and vines by hand, and using items in either hand. This project makes it run on the headset, with the 208 daily levels converted. You can play with friends on unmodified PC copies, with voice chat. This listing is release **v0.1.5**.

> [!WARNING]
> **Playing online uses an unofficial Steam client.** You sign in to Steam inside the headset, and Steam's Subscriber Agreement does not allow third-party clients. The author calls the risk to your account small but real.
>
> **Frame rate is an open problem.** The author measured 27 to 50 frames per second on a Quest 3, depending on the area. SpaceWarp is on by default to smooth it out.

**Install type: built on your PC.** PeakQuestBuilder makes the app on your computer from your own Steam copy of PEAK and installs it over USB. The project ships no game files.

---

### What you need
1. A Meta Quest 3 or 3S with **Developer Mode** on, about **16 GB** free, and a USB cable.
2. Your own copy of **PEAK** on Steam, version **3.2.0**.
3. Windows 10/11 (64-bit) or a Mac with Apple Silicon, 16 GB of RAM and about **80 GB** free.
4. A free Unity account.

---

### Step-by-step installation
1. Download **PeakQuestBuilder** for your computer from the [release page](https://github.com/Dobutsu/peak-quest-vr/releases/tag/v0.1.5), unzip it and read its `README.txt` (`README-mac.txt` on a Mac).
2. Connect the headset by USB and accept **Allow USB debugging**.
3. Start the builder. It finds your game, downloads the tools it needs and converts the levels. The first build takes 2 to 3 hours on a fast computer and 5 or more on a slower one.
4. The builder installs the game and the levels. Open it from **Library → Unknown Sources**.

**Do not share the APK or the levels.** They contain the game's files.

### Playing
**VR Graphics** in the settings has SpaceWarp and View Distance. Report problems to this project, not to PeakVR.$guide$,
  'The builder must match your game version: v0.1.5 is for PEAK 3.2.0. For low frame rates, keep SpaceWarp on and lower View Distance in VR Graphics.'
),
(
  'lethal-company-vr',
  'Lethal Company VR',
  'Dobutsu',
  'https://github.com/Dobutsu',
  'Lethal Company on the headset itself, with the LCVR mod''s motion controls. Collect scrap with friends on PC, voice chat included. Built on a Windows PC from your own Steam copy.',
  'source_port',
  'in_development',
  'https://questports-media.questports.workers.dev/covers/lethal-company-vr.png',
  'm7WGpI4Q8Q0',
  array['Quest 2', 'Quest 3', 'Quest 3S']::text[],
  array['Smooth Locomotion', 'Standing']::text[],
  true,
  'N/A (LCQuestBuilder on your PC builds and installs the game)',
  'https://store.steampowered.com/app/1966720/Lethal_Company/',
  'Requires your own copy (Steam)',
  'https://github.com/Dobutsu/lc-quest-vr/releases/tag/v0.1.5',
  'GitHub Releases',
  'https://github.com/Dobutsu/lc-quest-vr',
  'v0.1.5',
  '2026-12-23T10:44:29Z',
  false,
  $guide$### Overview
**Lethal Company VR** runs **Lethal Company** (Zeekerss) standalone on Meta Quest. The VR comes from **LCVR** by DaXcess: motion controls, VR interactions with the ship and items, and the VR HUD. This project makes it run on the headset. You can play with friends on unmodified PC copies, with voice chat. This listing is release **v0.1.5**.

> [!WARNING]
> **Low frame rate.** The author reports about 30 frames per second on a Quest 3, and 23 to 27 on a Quest 2.

**Install type: built on your PC.** LCQuestBuilder makes the app on your computer from your own Steam copy of Lethal Company and installs it over USB. The project ships no game files.

---

### What you need
1. A Meta Quest 2 or 3 with **Developer Mode** on, and a USB cable.
2. Your own copy of **Lethal Company** on Steam.
3. A Windows 10/11 (64-bit) PC, 16 GB of RAM and about **60 GB** free.
4. A free Unity account.

---

### Step-by-step installation
1. Download **LCQuestBuilder** from the [release page](https://github.com/Dobutsu/lc-quest-vr/releases/tag/v0.1.5), unzip it and read its `README.txt`.
2. Connect the headset by USB and accept **Allow USB debugging**.
3. Start the builder. It finds your game and downloads the tools it needs. The first build takes one to a few hours.
4. The builder installs the game. Open it from **Library → Unknown Sources**.

**Do not share the APK.** It contains the game's files.

### Playing with friends
- **LAN:** a friend hosts in LAN mode and you join by IP. The host's UDP port 7777 must be reachable. You can also host from the headset this way.
- **Online lobbies:** these need **LCQuestSteamBridge**, a small Windows program that runs next to Steam on your own PC. Check the project's [releases](https://github.com/Dobutsu/lc-quest-vr/releases) for it.

Report problems to this project, not to LCVR.$guide$,
  'If a friend cannot be reached in LAN mode, check that UDP port 7777 is open on the host. Report problems on this project''s GitHub, not to LCVR.'
)
on conflict (slug) do nothing;

commit;
