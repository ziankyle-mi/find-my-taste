# Find My Taste

A quiet wallpaper gallery up front, and a PIN-locked vault called Aftertaste behind the wordmark. Built with FastAPI, SQLite, and vanilla HTML, CSS, and JS. No frontend build step.

## Public gallery

Browse 18 wallpapers in desktop and phone formats with keyboard arrows, thumbnails, swipe gestures, or the All works index. Downloads match the format on screen. Phone wallpapers are portrait crops except Last Light, which uses its own composition. Four historical paintings link to their Wikimedia Commons records; Last Watch is AI-generated.

To export the public gallery on its own without the private entry, run:

```sh
python templates/gallery.py
```

## Aftertaste vault

Click the Find My Taste wordmark and enter your four-digit PIN. Press `/` to search across everything, use Add file to upload files up to 512 MB each (zip folders first), and hit the lock icon to sign out.

| Folder | What is in there |
| --- | --- |
| Templates | 12 offline sites (Eclipse, Monolith, Corso, Kōbō, Flyleaf, Kiln, Window Seat, Split, Carbon Copy, Open Channel, White Canvas, and Find My Taste). Download a ZIP, unzip, and open `index.html`. |
| Skills | A clickable Zian Kyle Design folder listing 17 private workflow skills (marked coming soon), plus 10 open-source agent skills linking straight to GitHub. |
| Sound FX | 10 playable 48 kHz WAVs: 7 edited CC0 recordings and 3 custom mixes. See [vault/sfx/credits.txt](vault/sfx/credits.txt). |
| Animations | 21 standalone CSS animations with full-bleed previews and a full-screen stage: 11 MIT typing, glitch, ASCII, CRT, and kinetic effects, 7 [Open Props](https://github.com/argyleink/open-props/blob/main/src/props.animations.css) motions, and 3 originals. Respects reduced motion. |
| Inspiration | One saved portfolio reference screenshot and 5 linked web references with downloadable notes. |
| Typography | 5 self-hosted WOFF2 fonts (Inter, Instrument Serif, Barlow Condensed, Archivo, and IBM Plex Mono). Click any font to inspect it full-screen, type live sample text, toggle uppercase, or download the file. |

Eclipse, Monolith, Corso, and Kōbō use fictional studios and placeholder emails. White Canvas keeps dropped files in memory for the current session only.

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
.venv/bin/python -m unittest discover -s tests
```

## Storage and licenses

Bundled assets live in `vault/library.py`, and template ZIPs rebuild in temporary storage each time the server starts. Your own uploads and the SQLite catalog stay in `.private/`, which git ignores. Back it up before wiping or moving the workspace.

Five wrong PIN attempts trigger a cooldown, and sessions expire after 30 minutes or on server restart. Keep this local, or put proper auth and HTTPS in front of it before hosting it publicly.

Font and icon licenses are in `site/fonts`, `site/tabler.txt`, `ui/fonts`, and `templates/white-canvas/inter.txt`.
