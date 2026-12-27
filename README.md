# Find My Taste

Browse eighteen wallpapers in desktop and phone formats. Four historical paintings link to their Wikimedia Commons source records. Last Watch is AI-generated. Use the arrows, thumbnails, swipe gestures or All works. Downloads use the displayed format. The phone images are portrait crops except for Last Light, which has its own composition.

## Aftertaste

Click the wordmark and enter your four-digit code. Open Templates, Skills, Sound FX, Animations, Inspiration or Typography. Press / to search all files. Use Add file to choose a destination, then upload one or more files up to 512 MB each. Zip folders first. The lock signs out.

Templates require a preview image (JPEG, PNG or WebP up to 8 MB and 24 megapixels). Click the screenshot for a larger view. Skills and Typography require a short explanation per file. Type under Typography → Fonts to compare the ten bundled families with the same text.

The repository includes two website templates. Run `python templates/gallery.py` to export the current gallery without the private entry. Serve `templates/white-canvas/` for the interactive White Canvas demo. Its six objects are visual samples. Files added to that demo last for the session.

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

New checkouts start with an empty library. Uploads and the SQLite index live together in `.private`. Git excludes this directory. Back it up separately before moving or resetting the workspace.

## Checks

```sh
.venv/bin/python -m pip install httpx
node --check site/gallery.js
node --check ui/desk.js
.venv/bin/python -m unittest discover -s tests
```

Font and icon licenses are under `site/fonts`, `site/tabler.txt`, `ui/fonts` and `templates/white-canvas/inter.txt`.
