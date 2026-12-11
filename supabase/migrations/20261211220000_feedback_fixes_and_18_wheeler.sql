-- Act on site feedback and player reports (2026-12-11):
--   18-wheeler-vr: restored. Removed on 2026-11-03 because its GitHub repo vanished; the author moved it to
--     GitLab (f1nal.b0ss/18-wheeler-decomp) and asked again in port_suggestions. v0.2.0 APK, package
--     com.flycast.emulator.wheeler18 read from the APK with scripts/verify-apk-packages.mjs.
--   jurassic-park-arcade-vr: tip from site_feedback, the Windows build fails in a path with spaces.
--   virtuatennis3-vr: the author reported in site_feedback that it plays well on Quest 3: playable_beta.
--   umbrella-chronicles-vr: v0.1.6, and what to do when it will not start after a crash (8 "can't run" reports).
--   fotg-vr: guide rewritten for the One-Tap Installer (the app downloads its own data since 0.3.x; the old guide
--     sent players to a PC) and the Quest 3S start-up crash workaround (5 "can't run" reports).
--   wario-land-4-vr: warns about the open start-up hang (issue #1; 5 "can't run" reports).
--
-- Apply in the Supabase SQL editor after merge.

begin;

update public.ports set
  troubleshooting_notes = 'Build from a folder whose path has no spaces (for example C:\jurassic-park-arcade-quest on Windows): a path such as C:\Users\Jane Doe\... makes the build fail even with good game files. Requires building the APK locally on a PC with Android NDK. The game files must be pushed to /sdcard/Android/data/com.jp2015.vr/files/game/ with push_data.sh. The game runs in Free Play mode by default so no coin input is required.',
  installation_guide = $guide$### Overview
**Jurassic Park Arcade on Meta Quest** is Raw Thrills' hit 2015 light-gun rail shooter statically recompiled to C and built natively for Meta Quest. There is no emulator: the original x86 Linux binary (and 15 bundled libraries) was translated to C via static binary recompilation (`tools/recomp/lift.py`) and compiled with the Android NDK for ARM64.

The game renders onto a 4-meter-wide virtual cinema screen floating in full VR at a steady 72 fps, using the Touch controllers for precision gun aiming, trigger fire, and start buttons.

**Install type: PC recompilation & build required.**

> [!WARNING]
> **No precompiled APK is distributed.** Because Raw Thrills' *Jurassic Park Arcade* is commercial arcade software, the author cannot distribute prebuilt APK binaries. You must provide your own copy of the arcade game files and compile the APK on a PC using the project's build scripts.

---

### Prerequisites
1. **Meta Quest 2, 3, 3S, or Pro** with Developer Mode enabled.
2. PC (Windows with Git Bash, Linux, or macOS) with Android SDK/NDK installed.
3. Original arcade game files from Raw Thrills' *Jurassic Park Arcade* (2015).

---

### Step-by-Step Build & Installation
> [!TIP]
> **Use a folder path without spaces.** On Windows, a path like `C:\Users\Jane Doe\...` makes the build fail even when your game files are fine (reported by a player). Clone into a short path such as `C:\jurassic-park-arcade-quest\`.

1. Clone the repository on your PC:
   `git clone https://github.com/Lovecore/jurassic-park-arcade-quest.git`
   `cd jurassic-park-arcade-quest`
2. Place your arcade game files in the expected directory as described in `tools/quest/README.md`.
3. Run the automated lift and compilation script:
   `sh tools/quest/build_apk.sh`
4. Install the generated APK and push runtime data to the Quest over USB:
   `sh tools/quest/install.sh`
   `sh tools/quest/push_data.sh`
5. Launch **Jurassic Park Arcade** from **App Library → Unknown Sources** on your headset.

---

### Controls (Touch Controllers)
| Control | Action |
| --- | --- |
| Right controller aim | Gun cursor (Player 1) |
| Right trigger | Fire (Player 1) |
| A | Player 1 Start |
| X | Player 2 Start |
| Left thumbstick click | Recenter screen position |
| Right thumbstick up / down | Resize screen (larger / smaller) |
| Left trigger | Secondary input (grenade / special) |$guide$
where slug = 'jurassic-park-arcade-vr';

update public.ports set
  status = 'playable_beta',
  latest_version = 'v0.2.0',
  installation_guide = $guide$### Overview
**Virtua Tennis 3 VR** is a Meta Quest 3 / 3S / Pro port of Sega's arcade *Virtua Tennis 3* (Lindbergh, 2006). The game's x86 code is statically recompiled to C on your own computer and built against a runtime that stands in for the arcade cabinet. Nothing is emulated. Play **Classic** (the arcade picture on a big virtual screen) or **VR** (stand courtside in the full 3D stadium).

**Install type: built on your own PC, from your own arcade game folder.** There is no APK to download: the app holds code translated from the game, so everyone builds their own. The project ships no game files.

> [!NOTE]
> **Playable on Quest 3.** The author reports that every court and almost every player have been tested on a Quest 3 with no issues: perfectly playable, with minor bugs. Report problems on the project's GitHub issues.

---

### What you need
1. **Meta Quest 3, 3S or Pro** with Developer Mode on, and a USB-C data cable.
2. Your own **Virtua Tennis 3 arcade game folder** (`disk0`, the one that holds `vt3_Lindbergh/`, `shader/` and `lib/`), including `lib/libCg.so`. The port is built against the `vt3_Lindbergh_HD` (1360x768) executable and the script checks its SHA-256. Rev. A or Rev. C dumps work.
3. A **Mac or Windows PC** with Git, CMake, Ninja, Python 3.10+, a JDK 17+ (21 recommended) and the Android SDK with NDK 27 or 28. macOS also needs the Xcode command line tools.
4. About 7 to 15 minutes for the first build (most of it the recompile).

> [!WARNING]
> Some `vt3.bin` dumps are cut short and leave 11 to 12 player model `.efo` files (James Blake and Mario Ancic) empty or damaged. The build stops by default. If you bypass the check, the game plays but crashes in tournaments when those players load. Replace those files from a complete copy.

---

### Step-by-step installation
1. Install the build tools listed in the project README (macOS: Homebrew `cmake ninja`, `openjdk@21`, Android Studio's SDK Manager for the SDK and NDK; Windows: `winget install Git.Git Kitware.CMake Ninja-build.Ninja Microsoft.OpenJDK.21 Python.Python.3.12` plus the Android SDK).
2. **Mac:**
   `git clone --recursive https://github.com/mrchrisster/virtuatennis3-vr.git`, then `cd virtuatennis3-vr` and `scripts/build-quest-from-my-copy.sh --install /path/to/disk0`.
3. **Windows (PowerShell):** clone the same way, then run `.\scripts\build-quest-windows.ps1 -Install C:\path\to\disk0`.
4. The script checks your game folder, builds the libraries, recompiles your copy, builds `quest/VirtuaTennis3VR.apk`, installs it and copies the game files the app reads to `/sdcard/VirtuaTennis3/` on the headset. Run it again after an update or a failure: finished steps are skipped. Use `--check` (Mac) or `-Check` (Windows) to only verify your tools and game folder.
5. In the headset open **Library → Unknown Sources → Virtua Tennis 3 VR**.

---

### Updating
Pull the repository and run the same script again. Settings and saves on the headset are left alone.

---

### Controls (Touch controllers, either hand)

| Control | Action |
| --- | --- |
| Trigger | Top spin |
| A / X | Slice |
| B / Y | Lob |
| Stick | Move |
| Stick click | Start |
| Left menu button | Settings panel |

The settings panel switches between Classic and VR, and sets camera height, replays, sky, anti-aliasing, texture filtering, shadows, display rate and resolution per eye. It starts with settings tuned on a Quest 3; lower them on a Quest 3S or Pro if the frame rate drops. Progress saving is on by default (experimental).$guide$,
  troubleshooting_notes = 'Playable on Quest 3 (author-tested on every court); needs a Mac or Windows PC to build, and your own Virtua Tennis 3 arcade folder (disk0 with vt3_Lindbergh/, shader/ and lib/libCg.so). No APK is distributed. The game files the app reads are copied to /sdcard/VirtuaTennis3/. A dump that requires the cabinet''s security dongle check stops at start-up with ''Game Program Not Found''. Damaged player .efo models crash tournaments; replace them from a complete Rev. A or Rev. C copy. Lower the picture settings on a Quest 3S or Pro.'
where slug = 'virtuatennis3-vr';

update public.ports set
  latest_version = 'v0.1.6',
  installation_guide = $guide$### Overview
**Resident Evil: The Umbrella Chronicles VR** runs the Wii light-gun shooter natively on Meta Quest 3 as a standalone app: no PC, no streaming, no emulator. The game's PowerPC code was statically recompiled to native code (Lialan's Quest build of the `reuc-recomp` project, GPL-3.0). You play on a floating screen and aim with a Touch controller, which stands in for the Wii Remote.

**Install type: APK plus your own disc image.** The APK contains no game files. It reads your own North American disc image in place; nothing is unpacked or copied.

> [!WARNING]
> **Early build (v0.1.6).** Quest 3 only. The frame rate is not yet a steady 60 FPS in heavy scenes. The author has not yet confirmed that a real encrypted disc image loads with a real key on a headset, so expect rough edges. Please report problems to the project's GitHub issues.

---

### What you need
1. **Meta Quest 3** with Developer Mode enabled.
2. Your own disc image of **Resident Evil: The Umbrella Chronicles, North American release (game ID RBUE08)**, as a single `.wbfs` or `.iso` file. PAL (RBUP08) and Japanese (RBUJ08) do not work. `.rvz`, `.ciso`, `.wia` and split `.wbf1` files are not read: convert them to a plain `.iso` or a single `.wbfs` first (in Dolphin: right-click the game, then Convert File).
3. The **Wii common key** as a 16-byte file named `common-key.bin`. Wii discs are encrypted with it and the app does not include it. The project README says it can be taken from your own Wii.
4. A USB-C data cable and `adb`, or SideQuest.

---

### Step-by-step installation
1. Download `UmbrellaChroniclesVR-0.1.6.apk` from the GitHub release and install it with `adb install -r UmbrellaChroniclesVR-0.1.6.apk`, or drag it onto SideQuest.
2. Create the folder `UmbrellaChronicles` at the top of the headset's storage and copy your image and `common-key.bin` into it. Any file name ending in `.wbfs` or `.iso` works. The app also looks in `Download`; keep `common-key.bin` in the same folder as the image.
3. In the headset open **Library → Unknown Sources → Umbrella Chronicles VR**.
4. On the first start, Android opens the **All files access** screen: turn the switch on for the app, go back, and start the app again.

**Won't start any more after a crash?** Players report that after an in-game crash the app may not open again (it stays on a black screen). Restart the headset first; if it still won't open, reinstall the APK. Version 0.1.6 installs over 0.1.5 and adds Application SpaceWarp and display presets (90 Hz / 120 Hz with space warp, 72 Hz without) on the VR menu's Display page.

If something is missing, the app shows a short message and writes it to `HOW-TO-ADD-THE-GAME.txt` in `/sdcard/Android/data/org.uc.umbrellachronicles.vr/files/`.

---

### Updating
Install a newer APK over the old one (`adb install -r`). Settings and saves stay. Uninstalling the app deletes its settings and saves; your image and key stay in `UmbrellaChronicles`.

---

### Controls (Touch controllers)
The gun hand plays the Wii Remote. Pick it in the VR menu (Gun hand).

| Control | Action |
| --- | --- |
| Point the gun-hand controller | Aim |
| Trigger | Fire, confirm in menus |
| Grip, or trigger while pointing away from the screen | Reload |
| A (X with the left hand) | Action, pick up items |
| Hold A and swing | Knife |
| Hold A and pull the trigger | Grenade |
| B (Y with the left hand) | Next weapon |
| Shake the controller | Shake prompts |
| Thumbstick click | Pause (the game's menu) |
| Left menu button | VR menu |

The VR menu covers sight and laser style, gun hand, dual wield (the other hand plays player 2), screen distance, HUD position, recenter view, and display options such as resolution per eye, foveation, sharpening and glow. Lower the display settings if the frame rate drops.$guide$,
  port_download_url = 'https://github.com/lialan/reuc-vr/releases/download/quest-v0.1.6/UmbrellaChroniclesVR-0.1.6.apk',
  last_github_update = '2026-11-12T14:24:50Z',
  troubleshooting_notes = 'Quest 3 only; early build. Needs your own NTSC-U (RBUE08) .wbfs or .iso image plus a 16-byte common-key.bin in the same folder (/sdcard/UmbrellaChronicles/ or Download). Turn on All files access for the app on first launch. If the app closes right away, check that the image is RBUE08 and the key is correct; the app writes details to HOW-TO-ADD-THE-GAME.txt in Android/data/org.uc.umbrellachronicles.vr/files/. If it stops opening after a crash, restart the headset, then reinstall the APK if needed. Music over a black screen at a stage start: press the Meta button once to bring the picture back (known issue).'
where slug = 'umbrella-chronicles-vr';

update public.ports set
  installation_guide = $guide$### Overview
**Star Wars: Fate of the Galaxy VR** is a beta VR port of [Fate of the Galaxy](https://www.moddb.com/games/fate-of-the-galaxy), the free Star Wars Original Trilogy total conversion, by SgtBilko76 (Port Royale). It runs natively on Meta Quest 3 (and PICO) on the [FreeSpace Open](https://github.com/scp-fs2open/fs2open.github.com) engine with OpenXR: head-tracked stereo space, full 3D cockpits with working instruments, and a HUD fixed in front of your ship. Flight holds 72 fps on Quest 3.

> [!NOTE]
> The APK holds no game data. The Fate of the Galaxy data is free (2.6 GB download, about 9 GB on the headset). **FreeSpace 2 is not needed.** The data is put on the headset from a PC.

---

### Prerequisites
* Meta Quest 3 or 3S with Developer Mode on. Tested by the author on Quest 3; on Quest 3S see the start-up tips below.
* Wi-Fi on the headset and about 5 GB of free storage.

---

### Step-by-Step Installation
1. Install the APK via 1-click on QuestPorts, or install `FotG-VR-v0.3.8-beta.apk` with SideQuest or `adb install -r -g`.
2. Start **Fate of the Galaxy VR** from **Unknown Sources** and allow **access to all files**.
3. The **One-Tap Installer** downloads the free Fate of the Galaxy data by itself (2.6 GB download, 4.6 GB on the headset) and starts the game. Keep the headset on Wi-Fi until the menu appears. No PC and no FreeSpace 2 needed.

Updating: install a newer APK over the old one. When Fate of the Galaxy has a new release, the app shows **Update** and downloads only the changed parts. Pilots and settings are kept.

### If it does not start
* **Beep, then back to the home screen after 5-6 s** (seen mostly on Quest 3S): **restart the headset** and open the game again; that fixed it for several players. Also update the headset to the newest Horizon OS and check that **All files access** is on for the app.
* Check that `/sdcard/FotG/FotG_R/data` holds `tables`, `models` and `maps`. If a folder is missing, delete `/sdcard/FotG` and let the installer download again.
* **The ship does not steer in the first mission:** it is a training mission. Steering is switched off until you complete the comms sequence the mission asks for.

---

### Controls
Jet layout (default since 0.3.3): the **right stick** flies the ship (pitch and turn); the **left stick** is the throttle lever (up/down, stays where you leave it) and rolls (left/right). At full throttle, let the left stick come back a little and push it forward again to boost. Prefer the old layout? In flight, hold the left Menu button for a moment and pick **Classic** in the controller setup panel.

| Input | Action |
|---|---|
| Right trigger / left trigger | Guns / missiles |
| Left stick tap | Link or unlink lasers |
| Left stick click (hold 1 s) | Jump to hyperspace (end mission) |
| Right grip tap | S-foils |
| Right grip (hold) | Comms ring: Ships, Wings, All Fighters, Reinforcements, Rearm; answers 1-9; N key |
| Left grip (hold) | Ring with missile salvo and laser link |
| A / B | Target nearest enemy / ship in crosshair |
| Left Menu tap | Pause menu |

Menus: point with either controller and pull the trigger to click, A is Enter, B or the left Menu button is Escape.$guide$,
  troubleshooting_notes = 'Beta, tested by the author on Quest 3. The One-Tap Installer downloads the free game data on first start (Wi-Fi, about 5 GB free). If it beeps and closes after a few seconds (mostly Quest 3S), restart the headset, update Horizon OS and check All files access. In the first (training) mission, steering stays off until you complete the comms sequence. Deferred lighting is off for frame rate.'
where slug = 'fotg-vr';

update public.ports set
  installation_guide = $guide$### Overview
Wario Land 4 VR is an unofficial Quest project that statically recompiles the Game Boy Advance game and presents its layers in stereoscopic depth. It is not an emulator or a first-person VR game.

> [!WARNING]
> **Known problem: may not start.** Several players on Quest 3 report that the app stays on the three loading dots and never opens (project issue #1, still open, no fix yet). The author's WarioWare: Twisted VR starts on the same headsets. If it hangs for you, report it on the project's GitHub issues with your Horizon OS version.

**Install type: APK plus your own ROM.** The release contains no ROM, graphics, sound or save data.

### Installation
1. Enable Developer Mode and sideload `wario-land-4-vr-quest.apk`, for example with SideQuest or `adb install -r`.
2. Put your own legally obtained Wario Land 4 (USA, Europe) `.gba` file on the headset, for example in Downloads.
3. Open **Library → Unknown Sources → Wario Land 4 VR** and select the ROM on first launch. It is checked against SHA-1 `b9fe05a8080e124b67bce6a623234ee3b518a2c1` and copied into the app once. No BIOS is needed.

The left Menu button opens options for save states, depth, passthrough or a dark room, and recentering. The release APK does not include the menu logo.$guide$,
  troubleshooting_notes = 'Known problem: on some Quest 3 headsets it stays on the three loading dots and never opens (GitHub issue #1, no fix yet). Use your own Wario Land 4 (USA, Europe) GBA ROM with SHA-1 b9fe05a8080e124b67bce6a623234ee3b518a2c1. The release APK does not include the ROM or menu logo.'
where slug = 'wario-land-4-vr';

insert into public.ports (
  slug, title, developer, developer_url, short_description, category, status, cover_image_url, youtube_video_id, supported_hardware, locomotion_types, has_6dof_controls, internal_storage_path, base_game_url, base_game_store, port_download_url, port_download_source, github_url, latest_version, last_github_update, featured, installation_guide, troubleshooting_notes
) values (
  '18-wheeler-vr',
  '18 Wheeler VR',
  'f1nal.b0ss',
  'https://gitlab.com/f1nal.b0ss',
  'Sega AM2''s 18 Wheeler: American Pro Trucker (Dreamcast) in standalone VR, driven from a 3D truck cab with a live steering wheel. Bring your own USA disc image.',
  'emulator',
  'in_development',
  'https://questports-media.questports.workers.dev/covers/18-wheeler-vr.png',
  'HyZ3hFVmHOs',
  array['Quest 2', 'Quest 3', 'Quest 3S']::text[],
  array['VR Steering Wheel', 'Seated']::text[],
  true,
  '/sdcard/Download/',
  'https://en.wikipedia.org/wiki/18_Wheeler:_American_Pro_Trucker',
  'Requires your own copy (Dreamcast disc image, USA MK-51064, .gdi or .chd)',
  'https://gitlab.com/api/v4/projects/89319766/packages/generic/18wheeler-vr/0.2.0/18wheeler-vr.apk',
  'GitLab Releases',
  'https://gitlab.com/f1nal.b0ss/18-wheeler-decomp',
  'v0.2.0',
  '2026-11-22T22:08:17Z',
  false,
  $guide$### Overview
**18 Wheeler VR** puts you in the cab of Sega AM2's **18 Wheeler: American Pro Trucker** (Dreamcast, 2001) on Meta Quest, in standalone VR. It is a Flycast-based port with a reverse-engineered cockpit mode: a 3D truck interior (leather cab, woodgrain dash, CB radio, an air-horn cord to pull), a live 3D steering wheel you drive with the Touch controllers, a wider cockpit field of view and diesel rumble haptics. This listing is release **v0.2.0**.

The project moved from GitHub to GitLab after the author's GitHub account was taken down.

**Install type: APK plus your own disc image.** The project ships no Sega code or game files.

---

### What you need
1. A Meta Quest 2, 3 or 3S with **Developer Mode** on.
2. Your own disc image of **18 Wheeler: American Pro Trucker, USA** (`MK-51064`), as `.gdi` (with its track files) or `.chd`.

---

### Step-by-step installation
1. Download `18wheeler-vr.apk` from the [GitLab release](https://gitlab.com/f1nal.b0ss/18-wheeler-decomp/-/releases/v0.2.0) and install it with SideQuest or `adb install -r 18wheeler-vr.apk`.
2. Copy your `.gdi` (with all its track files) or `.chd` to the headset's `Download` folder.
3. Open **18 Wheeler VR** from **Library → Unknown Sources**. The setup screen finds the game in `Download`.

Drive in the first-person cockpit view: steer with the 3D wheel, use the triggers as pedals, and pull the overhead cord for the air horn.$guide$,
  'Only the USA disc (MK-51064) is supported. Put the .gdi with all its track files, or a .chd, in Download. Report problems on the project''s GitLab issues.'
)
on conflict (slug) do nothing;

commit;
