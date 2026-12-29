"""Single-owner gallery. Run one worker so sign-in throttling and sessions are shared."""
import io
import os
import re
import secrets
import sqlite3
import time
from contextlib import closing
from pathlib import Path
from threading import Lock

from fastapi import FastAPI, HTTPException, Request, Response
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from PIL import Image
from starlette.concurrency import run_in_threadpool
from starlette.datastructures import UploadFile
from vault import library

ROOT = Path(__file__).resolve().parent
PRIVATE = Path(os.getenv("STASH_PATH", ROOT / ".private"))
CODE = PRIVATE / "access-code.txt"
if not CODE.is_file() or not re.fullmatch(r"[0-9]{4}", CODE.read_text().strip()):
    raise RuntimeError("Set a four-digit code in .private/access-code.txt before starting.")
DB = PRIVATE / "catalog.db"


def initialize():
    with closing(sqlite3.connect(DB)) as db:
        db.execute("CREATE TABLE IF NOT EXISTS files (id TEXT PRIMARY KEY, name TEXT, category TEXT, size INTEGER)")
        db.execute("CREATE TABLE IF NOT EXISTS details (id TEXT PRIMARY KEY, description TEXT, preview BLOB, mime TEXT)")


initialize()
bundled = library.assets()
app = FastAPI(docs_url=None, redoc_url=None, openapi_url=None)
sessions: dict[str, float] = {}
attempts: list[float] = []
guard = Lock()
cookie = "fmt_session"
limit = 512 * 1024 * 1024


@app.middleware("http")
async def protect(request: Request, call_next):
    path = request.url.path
    private = path.startswith(("/stash", "/api"))
    if private and request.method != "GET" and request.headers.get("x-gallery") != "1":
        return JSONResponse({"detail": "Invalid request."}, 403)
    if (private and path != "/api/unlock"
            and sessions.get(request.cookies.get(cookie, ""), 0) <= time.monotonic()):
        return JSONResponse({"detail": "Locked."}, 401, headers={"Cache-Control":"no-store"})
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin" if path == "/stash" else "no-referrer"
    if private:
        response.headers["Cache-Control"] = "private, no-store"
        response.headers["X-Robots-Tag"] = "noindex, nofollow"
    return response


@app.post("/api/unlock")
def unlock(request: Request, body: dict):
    pin = body.get("pin")
    if not isinstance(pin, str) or not re.fullmatch(r"[0-9]{4}", pin):
        raise HTTPException(400, "Enter four digits.")
    with guard:
        now = time.monotonic()
        attempts[:] = [t for t in attempts if t > now - 300]
        if len(attempts) >= 5:
            raise HTTPException(429, "Too many attempts. Try again in five minutes.")
        if not secrets.compare_digest(pin, CODE.read_text().strip()):
            attempts.append(now)
            raise HTTPException(401, "Incorrect code. Try again.")
        attempts.clear()
        for key in list(sessions):
            if sessions.get(key, 0) <= now:
                sessions.pop(key, None)
        sessions.pop(request.cookies.get(cookie, ""), None)
        token = secrets.token_urlsafe(32)
        sessions[token] = now + 1800
    response = JSONResponse({"ok": True})
    secure = request.url.scheme == "https" or request.headers.get("x-forwarded-proto") == "https"
    response.set_cookie(cookie, token, max_age=1800, httponly=True, secure=secure, samesite="strict")
    return response


@app.post("/api/lock")
def lock(request: Request):
    sessions.pop(request.cookies.get(cookie, ""), None)
    response = JSONResponse({"ok": True})
    response.delete_cookie(cookie)
    return response


@app.get("/stash")
def stash():
    return FileResponse(ROOT / "stash.html")


@app.api_route("/api/bgm", methods=["GET", "HEAD"])
def bgm():
    exts = (".mp3", ".m4a", ".wav", ".ogg", ".flac", ".opus")
    for stem in ("jane", "bgm"):
        for ext in exts:
            for candidate in PRIVATE.iterdir() if PRIVATE.is_dir() else ():
                if candidate.is_file() and candidate.name.lower() == stem + ext:
                    return FileResponse(candidate)
    raise HTTPException(404, "No local track.")


@app.get("/api/files")
def catalog():
    with closing(sqlite3.connect(DB)) as db:
        db.row_factory = sqlite3.Row
        rows = db.execute("""SELECT files.*, description, mime AS preview FROM files
                             LEFT JOIN details USING(id) ORDER BY files.rowid DESC""")
        uploads = [dict(r) for r in rows]
    for item in uploads:
        if item['category'].split('/')[0] == 'Inspiration':
            item['category'] = 'Other'
    names = {(item['category'], item['name'].casefold()) for item in uploads}
    return uploads + [item for _, item in bundled.values()
                      if (item['category'], item['name'].casefold()) not in names]


@app.get("/api/files/{uid}/preview")
def show_preview(uid: str):
    if uid in library.SITES:
        previews = library.WEB if uid in library.LIVE_SITES else library.TEMPLATES/'previews'
        return FileResponse(previews/f'{uid}.webp')
    if uid in bundled:
        path, item = bundled[uid]
        if item.get('preview') == 'image/svg+xml':
            return FileResponse(path, media_type=item['preview'],
                                headers={"Content-Security-Policy": "default-src 'none'; sandbox"})
        if item.get('sound') or item.get('preview'):
            return FileResponse(path)
    with closing(sqlite3.connect(DB)) as db:
        row = db.execute("SELECT preview, mime FROM details WHERE id=?", (uid,)).fetchone()
    if not row or not row[0]:
        raise HTTPException(404, "Preview unavailable.")
    return Response(row[0], media_type=row[1], headers={"Content-Security-Policy": "default-src 'none'; sandbox"})


def preview_type(data):
    try:
        with Image.open(io.BytesIO(data), formats=["JPEG", "PNG", "WEBP"]) as image:
            if image.width * image.height > 24000000:
                raise HTTPException(413, "Use a preview under 24 megapixels.")
            mime = Image.MIME[image.format]
            image.verify()
            return mime
    except (OSError, SyntaxError, ValueError, Image.DecompressionBombError) as exc:
        raise HTTPException(400, "Choose a valid JPG, PNG or WebP preview.") from exc


@app.post("/api/files")
async def upload(request: Request, category: str, name: str, description: str = ""):
    if category not in ("Templates", "Templates/Website", "Templates/Video", "Templates/Design", "Templates/Posters",
                        "Skills", "SFX", *(f"SFX/{group}" for group in library.SFX_GROUPS),
                        "Other", "Animations", "Animations/Glitch & Text", "Animations/Transitions",
                        "Animations/Loops", "Animations/Motion presets",
                        "Components", *(f"Components/{group}" for group in library.COMPONENTS),
                        "Palettes", "Typography", "Typography/Fonts", "Typography/Pairings", "Typography/Specimens"):
        raise HTTPException(400, "Choose a category.")
    if not name.strip() or len(name) > 240 or re.search(r'[/\\\x00-\x1f\x7f]', name):
        raise HTTPException(400, "Choose a shorter, valid filename.")
    description = description.strip()
    if category.split("/")[0] in ("Skills", "Typography") and not description:
        raise HTTPException(400, "Write a short description for this file.")
    if len(description) > 360:
        raise HTTPException(400, "Keep the description under 360 characters.")
    if category.startswith("Templates"):
        async with request.form(max_files=2, max_fields=0) as form:
            asset, cover = form.get("asset"), form.get("preview")
            if not isinstance(asset, UploadFile) or not isinstance(cover, UploadFile):
                raise HTTPException(400, "Include a screenshot of the template.")
            preview = await cover.read(8 * 1024 * 1024 + 1)
            if len(preview) > 8 * 1024 * 1024:
                raise HTTPException(413, "Choose a preview up to 8 MB.")
            mime = await run_in_threadpool(preview_type, preview)

            async def chunks():
                while chunk := await asset.read(1024 * 1024):
                    yield chunk

            return await save_file(chunks(), category, name, description, preview, mime)
    return await save_file(request.stream(), category, name, description)


async def save_file(chunks, category, name, description, preview=None, mime=None):
    uid = secrets.token_hex(16)
    target = PRIVATE / uid
    size = 0
    try:
        with target.open("xb") as out:
            async for chunk in chunks:
                size += len(chunk)
                if size > limit:
                    raise HTTPException(413, "Files must be 512 MB or smaller.")
                await run_in_threadpool(out.write, chunk)
        with closing(sqlite3.connect(DB)) as db:
            db.execute("INSERT INTO files VALUES (?,?,?,?)",(uid, name, category, size))
            db.execute("INSERT INTO details VALUES (?,?,?,?)",(uid, description, preview, mime))
            db.commit()
    except BaseException:
        target.unlink(missing_ok=True)
        raise
    return {"id": uid, "description": description, "preview": mime}


@app.get("/api/files/{uid}")
def download(uid: str):
    if uid in bundled:
        path, item = bundled[uid]
        return FileResponse(path, media_type='application/octet-stream', filename=item['name'])
    with closing(sqlite3.connect(DB)) as db:
        row = db.execute("SELECT name FROM files WHERE id=?", (uid,)).fetchone()
    if not row or not (PRIVATE / uid).is_file():
        raise HTTPException(404, "File not found.")
    return FileResponse(PRIVATE / uid, media_type="application/octet-stream", filename=row[0],
                        headers={"Content-Security-Policy": "default-src 'none'; sandbox"})


app.mount("/stash", StaticFiles(directory=ROOT / "ui"))
app.mount("/", StaticFiles(directory=ROOT / "site", html=True))
