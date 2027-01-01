# Find My Taste

A quiet wallpaper gallery up front, and a PIN-locked vault called Aftertaste behind the wordmark. Built with FastAPI, SQLite, and vanilla HTML, CSS, and JS. No frontend build step.

## Public gallery

Browse 25 wallpapers in desktop and phone formats with keyboard arrows, thumbnails, swipe gestures, or the All works index. Downloads match the format on screen. Last Light, Spin Cycle, Kingfisher and Bivouac have dedicated portrait compositions. Four historical paintings link to their Wikimedia Commons records. Last Watch and the newer originals use generated artwork.

To export the public gallery on its own without the private entry, run:

```sh
python templates/gallery.py
```

## Aftertaste vault

Click the Find My Taste wordmark and enter your four-digit PIN. Press `/` to search across everything, use Add file to upload files up to 512 MB each (zip folders first), and hit the lock icon to sign out.

| Folder | What is in there |
| --- | --- |
| Templates | 46 website examples, 8 editable SVG designs, 6 full-size PNG posters and 145 YouTube references. For websites, unzip the download and open `index.html`. For designs, open the SVG in a vector editor to change the text and artwork. |
| Skills | 6 downloadable skills, 20 GitHub links and 17 private previews. Each includes a use case, a sample prompt and an example result. |
| Sound FX | 22 playable 48 kHz WAVs including 12 Kenney interface effects, 7 other edited CC0 sounds and 3 custom mixes. See [vault/sfx/credits.txt](vault/sfx/credits.txt). |
| Animations | 21 standalone CSS animations with full-bleed previews and a full-screen stage: 11 MIT typing, glitch, ASCII, CRT, and kinetic effects, 7 [Open Props](https://github.com/argyleink/open-props/blob/main/src/props.animations.css) motions, and 3 originals. Respects reduced motion. |
| Components | 12 original SVG logos, 54 SVG icons and 109 interactive HTML examples. Preview, copy or download each one. Custom uploads remain download-only. |
| [Typography](http://127.0.0.1:3000/?view=typography#typography) | 22 downloadable WOFF2 styles, editable specimens, pairing suggestions and previews of installed fonts. Filter by Poster, Editorial, Interface, Mono, Pixel or On this Mac. Related previews for DIN 1451 Condensed Bold, Garage Gothic and Mesquite are labeled. |
| [Palettes](http://127.0.0.1:3000/?view=palettes#palettes) | 30 graphic studies including Design Masters and Sanzo Wada. Select a color to copy its hex value or open a print for contrast, color roles and CSS variables. |

[Templates → Website](http://127.0.0.1:3000/?view=websites#websites) includes live previews for Stillwater, Spiral, Storybook, Solar Atlas, Below, Pocket Playground, Pocket Cinema, Solstice, One Piece, Deadlock, Borough 08, Side B, Slide Table, Canvas Folio, Desk Days, Blue Hour, Night Clerk and Stride. After editing a live template, refresh its private download for already-running servers with `.venv/bin/python -c "from vault.library import WEB, LIVE_SITES, export_site; [export_site(key, WEB/(info[0]+'.zip')) for key, info in LIVE_SITES.items()]"`.

[Templates → Video](http://127.0.0.1:3000/?view=videos#videos) filters references by editing style. Open an editing brief for its reference cover, three YouTube preview stills, timed shot plan, visual direction, sound direction and delivery checks. Enter an optional project name to customize the copied prompt. Playback opens in a new tab. The vault stores no video files for these references.

For posters, use Add file in Templates → Posters. A JPEG, PNG or WebP up to 8 MB can serve as its own preview. Optional local poster links live in the ignored `ui/posters/index.json`. You can also place WebP originals in `templates/posters/` before starting the server.

Former Inspiration uploads appear in Other. The original references remain in `vault/inspiration/`.

Stillwater, Canvas Folio, Desk Days, Blue Hour, Eclipse, Monolith, Corso, and Kōbō use fictional studios and placeholder emails. White Canvas keeps dropped files in memory for the current session only.

## Run locally

Requires Python 3.12.

```sh
python -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
mkdir -p -m 700 .private
```

On a fresh checkout, save a four-digit PIN inside `.private/access-code.txt`, then start the server with one worker:

```sh
.venv/bin/python -m uvicorn server:app --host 127.0.0.1 --port 3000
```

Open `http://127.0.0.1:3000/`. After the first setup, only the `uvicorn` command is needed.

## Checks

```sh
.venv/bin/python -m pip install httpx
node --check site/gallery.js
node --check ui/desk.js
node --test tests/references.test.js
.venv/bin/python -m unittest discover -s tests
```

## Storage and licenses

Bundled assets live in `vault/library.py`, and template ZIPs rebuild in temporary storage each time the server starts. Your own uploads and the SQLite catalog stay in `.private/`, which git ignores. Back it up before wiping or moving the workspace.

Five wrong PIN attempts trigger a cooldown, and sessions expire after 30 minutes or on server restart. Keep this local, or put proper auth and HTTPS in front of it before hosting it publicly.

Font and icon licenses are in `site/fonts`, `site/tabler.txt`, `ui/fonts`, and `templates/white-canvas/inter.txt`.
