# Find My Taste

Browse eighteen wallpapers in desktop and phone formats. Four historical paintings link to their Wikimedia Commons source records. Last Watch is AI-generated. Use the arrows, thumbnails, swipe gestures or All works. Downloads use the displayed format. The phone images are portrait crops except for Last Light, which has its own composition.

## Aftertaste

Click the wordmark and enter your four-digit code. Open Templates, Skills, Sound FX, Animations, Inspiration or Typography. Press / to search all files. Use Add file to choose a destination, then upload one or more files up to 512 MB each. Zip folders first. The lock signs out.

Templates require a preview image (JPEG, PNG or WebP up to 8 MB and 24 megapixels). Click the screenshot for a larger view. Skills and Typography require a short explanation per file. Open any of the five bundled fonts under Typography to inspect live specimens, test custom text, or download the WOFF2 file.

Templates → Website includes twelve offline sites. Download a ZIP, extract it, then open `index.html`. Each README explains how to customize the site. Eclipse, Monolith, Corso and Kōbō use fictional studios and example email addresses. White Canvas keeps added files for the session. Run `python templates/gallery.py` to export the gallery alone without its private entry.

Press play in Sound FX or open any item in Animations to preview it. Downloads are 48 kHz WAVs and standalone CSS files. Seven sounds are edits of CC0 recordings and three are custom mixes of CC0 samples. See [audio credits](vault/sfx/credits.txt). Animations include eleven MIT open-source typing, glitch, ASCII/terminal, CRT, and kinetic effects alongside seven [Open Props](https://github.com/argyleink/open-props/blob/main/src/props.animations.css) motions and three originals. Short motion previews play three times at a slower pace with a toggle for original timing. Reduced motion disables playback of motion previews.

Inspiration contains the supplied portfolio screenshot and five linked references with downloadable notes. The links need internet access.

## Run locally

Use Python 3.12. The site has no frontend build step.

```sh
python -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
mkdir -p -m 700 .private
```

On a fresh checkout, save a four-digit PIN in `.private/access-code.txt`. Then start the server.

```sh
.venv/bin/python -m uvicorn server:app --host 127.0.0.1 --port 3000
```

Set the PIN once on a fresh checkout. On later runs, use only the last command. Run one worker. Visit http://127.0.0.1:3000/ on the host.

## Storage and limits

Keep the preview private. The PIN is stored in a local file outside the public directory. Five incorrect attempts trigger a cooldown. Sessions expire after 30 minutes or when the server restarts. Use stronger authentication and HTTPS before exposing a private collection to the internet.

New checkouts include the bundled assets listed in `vault/library.py`. The server rebuilds the site ZIPs in temporary storage when it starts. Bundled files are part of the repository and require sign-in through the app. Uploads and the SQLite index live together in `.private`. Git excludes this directory. Back it up separately before moving or resetting the workspace.

## Checks

```sh
.venv/bin/python -m pip install httpx
node --check site/gallery.js
node --check ui/desk.js
.venv/bin/python -m unittest discover -s tests
```

Font and icon licenses are under `site/fonts`, `site/tabler.txt`, `ui/fonts` and `templates/white-canvas/inter.txt`.
