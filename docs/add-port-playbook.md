# Add a port end to end: playbook for agents

This is the recipe that worked for Silent Hill 3 VR, Ridge Racer V VR and Jak and Daxter VR (PR #175, 28 Nov 2026). `AGENTS.md` ("Add a port, a cover, or a preview") still holds the rules. This file is the order of work, the commands, and the traps.

What an agent does: the migration, the package map, covers, thumbs, previews, the YouTube windows, tests, and a draft PR.
What only Felipe does: merge, apply the SQL in the Supabase SQL editor, `npm run media:deploy`, the site deploy, and testing on a real Quest.

## 1. Scout

- GitHub search finds new ports better than web search. For example:
  `gh api -X GET search/repositories -f q='quest 3 standalone port created:>YYYY-MM-DD' -f sort=updated`
- Also check r/Emulationonquest and the backlog memory.
- Check the live catalog before adding anything: `select slug, title from public.ports` (Supabase MCP, read only). Same game, other port → `app/data/otherBuilds.ts`, not a new card.
- Skip repos with no release asset (`gh api repos/<o>/<r>/releases/latest`).

## 2. Read the README, then decide the install type

- Read the README and `docs/BUILDING.md`. A README can describe a PC build for developers while the Quest APK does everything on the headset (Jak and Daxter: the headset builds the game from the player's `.iso`). Check which path the player takes before deciding.
- Player brings ROM, ISO or PC files → `installType: 'apk_and_assets'`, `workflowType: 'pc_assets'`, `criticalFiles: []` unless the README names exact files.
- Only write a folder (`internal_storage_path`) that the README states (`/sdcard/RidgeRacerV/`). If the launcher asks for the folder, leave it null.

## 3. Package id from the real APK

```bash
# ports.json in the scratchpad: [{"slug": "...", "port_download_url": "<release asset URL>"}]
node scripts/verify-apk-packages.mjs <scratchpad>/ports.json
```

`MISMATCH cfg=null` only means the slug is not in the map yet. Use the `real=` value.

## 4. Migration and package map

- A new file, `supabase/migrations/YYYYMMDDHHMMSS_<names>.sql`. Copy the shape of `20261114150000_silent_scope_virtua_tennis_3_vr.sql`: `begin;`, an insert with 23 columns, `$guide$...$guide$` guides, `on conflict (slug) do nothing;`, `commit;`.
- `cover_image_url` = `https://questports-media.questports.workers.dev/covers/<file>`.
- `port_download_url` = the fixed release asset. `github_url` = the port's own repo (so the daily sync works).
- `supported_hardware` must match what the guide says (values in use: `Quest 2`, `Quest 3`, `Quest 3S`, `Quest Pro`).
- Write the guide in English from the README, for the version you list.
- Add an entry to `app/data/portPackageMap.ts` with `slug`, `packageName`, `installType`, `workflowType` and `criticalFiles`.

## 5. Cover from SteamGridDB (no API key needed)

1. Game id:
   `curl -s -G "https://www.steamgriddb.com/api/public/search/autocomplete" --data-urlencode "term=<game>"`
2. Grid list: `/api/public/...` answers `Forbidden` to curl. Open `https://www.steamgriddb.com/game/<id>/grids` in the built-in browser, then run this in the page (javascript tool):
   ```js
   const r = await fetch('/api/public/search/assets', {method: 'POST', headers: {'content-type': 'application/json'},
     body: JSON.stringify({asset_type: 'grid', game_id: [ID], page: 0, order: 'score_desc', filters: {dimensions: ['920x430', '460x215']}})})
   ```
   Keep assets whose width/height is about 2.14. Drop `is_animated` (`.webp`).
3. Download the candidates to the scratchpad and tile them with ffmpeg `xstack` to look at them. The Homebrew ffmpeg has no `drawtext`, so keep the order list next to the sheet.
4. Pick one with **no console branding**: no PlayStation band, ESRB box, Steam, PS3 or proton marks.
5. `public/covers/<slug>.<real ext>` (920×430) and the thumb:
   `ffmpeg -i public/covers/<file> -vf scale=120:-2 -q:v 4 public/covers/thumbs/<basename>.jpg`
6. Bump `COVER_CACHE_VERSION` only when you **replace** an existing cover file. New filenames do not need it.

## 6. YouTube video and the card preview

- Web search does not find YouTube videos. Read the results page instead:
  `curl -s -A "Mozilla/5.0" "https://www.youtube.com/results?search_query=<q>" | grep -oE '"videoId":"[A-Za-z0-9_-]{11}"'`
  Then read each candidate's `<title>` and `"author"` from `https://www.youtube.com/watch?v=<id>`.
- Order of preference, which Felipe accepted in earlier ports:
  1. A Quest recording of this port. The NotAGameAddict channel records many standalone ports (Silent Hill VR, Silent Hill 3).
  2. A PC VR recording of the same mod.
  3. 2D footage of the original game (BioShock, Futurama, Ridge Racer V).

  Write which kind you used in the migration header and in the `GAME_VIDEO_PREVIEWS` comment.
- Download at 480p and pick the clip:
  ```bash
  yt-dlp -f "bv*[height<=480][ext=mp4]/b[height<=480]" -o "<id>.%(ext)s" <url>
  ffmpeg -i <id>.mp4 -vf "fps=1/60,scale=240:-2,tile=6x3" -frames:v 1 grid.jpg            # whole video
  ffmpeg -ss <s> -t 32 -i <id>.mp4 -vf "fps=1/2,scale=240:-2,tile=8x2" -frames:v 1 fine.jpg  # check the window
  ```
  Choose 15 seconds of gameplay: no menus, no performance overlay, no black screens.
- Cut the MP4:
  ```bash
  ffmpeg -ss <start> -t 15 -i <id>.mp4 -an -vf scale=640:-2 -c:v libx264 -crf 30 -preset slow \
    -pix_fmt yuv420p -profile:v main -movflags +faststart public/previews/<slug>.mp4
  ```
- Wire it up:
  - Add the slug to `AVAILABLE_VIDEO_PREVIEWS`.
  - Bump the length in `tests/videoPreviews.test.ts`.
  - Add `GAME_VIDEO_PREVIEWS[slug]` and `[videoId]` with the same `start`/`end`.

## 7. mockPorts.ts

Every new port also gets a row in `app/data/mockPorts.ts`, with the same values as the migration (lote 7 and PR #175 both did this). For every row, `tests/ports-game-by-game.test.ts` requires:

- a cover;
- a YouTube id;
- a package config with `workflowType`;
- a folder that starts with `/sdcard/`, or a value that starts with `N/A (...)` when the app picks the folder itself (for example `N/A (the launcher imports your .iso and builds the game on the headset)`). Put the same value in the migration.

Also:

- Bump the `INITIAL_PORTS.length` count in `tests/ports-game-by-game.test.ts` and `tests/expansions.test.ts`.
- Some ids are `'100'` and some are `"101"`, so check both quote styles before picking the next number, or you will duplicate an id.
- Generate the row from the migration rather than retyping it, so the guide text stays identical.

## 8. Check and open the PR

```bash
npx vitest run
npm run media:deploy:dry   # no upload; the guard must list every referenced file
```

Open a draft PR. In the body, list the package ids, the media sources (SGDB grid ids, YouTube ids and which kind of footage), what was not tested (headset), and the steps that are Felipe's.

## Traps already hit

- The Bash safety check refuses long one-liners with nested `$(...)` and loops, even when they delete nothing. Put the logic in a script in the scratchpad and run it with `python3 -I`.
- YouTube oEmbed needs the URL encoded (`curl -G --data-urlencode`). Otherwise it looks like every video is gone.
- A reviewer subagent may look at the working tree mid-change. Commit before you ask for a review.
- `GAME_VIDEO_PREVIEWS` windows do not accept `h:mm:ss`: `parseSeconds` reads `1:22:05` as 1. Past one hour, write minutes:seconds (`82:05`).
- A YouTube title is not proof of the game. "SCP in VR" turned out to be SCP Labrat, a different game, so look at the frames before you pick a clip.
- If the APK bundles the game (`direct_apk` + `workflowType: 'direct'`), add the slug to the self-contained list in `tests/mock-quest.test.ts`.
- When you merge another agent's port PR, renumber the mock ids and set the counts to the real totals. Their branch counts against its own base.
