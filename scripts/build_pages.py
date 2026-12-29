"""Build static output for Cloudflare Pages (`dist/`) with gated Vault assets."""
import json
import mimetypes
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

from vault import library  # noqa: E402

DIST = ROOT / 'dist'
VAULT = DIST / '_vault'
CHUNK_LIMIT = 20 * 1024 * 1024  # Keep every file well under Cloudflare Pages' 25 MiB cap.


def copy_tree(src: Path, dst: Path, skip=()):
    skip_set = {src / p for p in skip}
    for path in sorted(src.rglob('*')):
        if any(path == s or s in path.parents for s in skip_set):
            continue
        if path.name == '.DS_Store' or path.is_symlink():
            continue
        target = dst / path.relative_to(src)
        if path.is_dir():
            target.mkdir(parents=True, exist_ok=True)
        else:
            target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(path, target)


def write_blob(src: Path, uid: str, blobs_dir: Path):
    size = src.stat().st_size
    if size <= CHUNK_LIMIT:
        name = f'{uid}.bin'
        shutil.copy2(src, blobs_dir / name)
        return [name]
    parts = []
    with src.open('rb') as f:
        idx = 0
        while True:
            chunk = f.read(CHUNK_LIMIT)
            if not chunk:
                break
            name = f'{uid}.part{idx}'
            (blobs_dir / name).write_bytes(chunk)
            parts.append(name)
            idx += 1
    return parts


def main():
    if DIST.exists():
        shutil.rmtree(DIST)
    DIST.mkdir(parents=True)

    # Public wallpaper gallery at /
    copy_tree(ROOT / 'site', DIST)
    # Prevent Cloudflare Pages SPA fallback from serving index.html with 200 on missing paths.
    (DIST / '404.html').write_text('<!doctype html><meta charset="utf-8"><title>Not Found</title><p>Not Found</p>\n', encoding='utf-8')
    # Long-lived cache headers for static wallpaper art, thumbnails, and self-hosted fonts.
    (DIST / '_headers').write_text(
        '/art/*\n'
        '  Cache-Control: public, max-age=604800, stale-while-revalidate=2592000\n'
        '/phone/*\n'
        '  Cache-Control: public, max-age=604800, stale-while-revalidate=2592000\n'
        '/thumbs/*\n'
        '  Cache-Control: public, max-age=604800, stale-while-revalidate=2592000\n'
        '/fonts/*\n'
        '  Cache-Control: public, max-age=31536000, immutable\n',
        encoding='utf-8',
    )

    # Private Vault HTML + ui/ assets (blocked externally at /_vault/* by functions/_middleware.js)
    VAULT.mkdir(parents=True)
    shutil.copy2(ROOT / 'stash.html', VAULT / 'stash.html')
    copy_tree(ROOT / 'ui', VAULT / 'stash', skip=('posters/index.json',))
    # Provide an empty public-safe index for optional posters so /stash/posters/index.json always returns valid JSON.
    (VAULT / 'stash' / 'posters').mkdir(parents=True, exist_ok=True)
    (VAULT / 'stash' / 'posters' / 'index.json').write_text('[]\n', encoding='utf-8')

    blobs_dir = VAULT / 'blobs'
    previews_dir = VAULT / 'previews'
    blobs_dir.mkdir()
    previews_dir.mkdir()

    bundled = library.assets()
    catalog = []
    manifest = {}

    for uid, (path, meta) in bundled.items():
        catalog.append(meta)
        parts = write_blob(path, uid, blobs_dir)

        preview_file = None
        preview_type = None
        sandbox = False
        if uid in library.SITES:
            previews = library.WEB if uid in library.LIVE_SITES else library.TEMPLATES / 'previews'
            src_prev = previews / f'{uid}.webp'
            preview_file = f'{uid}.webp'
            preview_type = 'image/webp'
            shutil.copy2(src_prev, previews_dir / preview_file)
        elif meta.get('preview') == 'image/svg+xml':
            preview_file = f'{uid}.svg'
            preview_type = 'image/svg+xml'
            sandbox = True
            shutil.copy2(path, previews_dir / preview_file)
        elif meta.get('preview') in ('image/png', 'image/webp'):
            ext = '.png' if meta['preview'] == 'image/png' else '.webp'
            preview_file = f'{uid}{ext}'
            preview_type = meta['preview']
            shutil.copy2(path, previews_dir / preview_file)
        elif meta.get('sound'):
            preview_file = f'{uid}.wav'
            preview_type = 'audio/wav'
            shutil.copy2(path, previews_dir / preview_file)

        manifest[uid] = {
            'name': meta['name'],
            'size': meta['size'],
            'parts': parts,
            'preview': preview_file,
            'previewType': preview_type or mimetypes.guess_type(meta['name'])[0] or 'application/octet-stream',
            'sandbox': sandbox,
        }

    (VAULT / 'files.json').write_text(json.dumps(catalog), encoding='utf-8')
    (VAULT / 'manifest.json').write_text(json.dumps(manifest), encoding='utf-8')

    all_files = [p for p in DIST.rglob('*') if p.is_file()]
    max_file = max(all_files, key=lambda p: p.stat().st_size)
    print(f'Built dist/: {len(all_files)} files, {len(catalog)} vault items, '
          f'largest={max_file.relative_to(DIST)} ({max_file.stat().st_size / 1024 / 1024:.2f} MiB)')
    assert max_file.stat().st_size < 25 * 1024 * 1024, 'File exceeds Cloudflare Pages 25 MiB limit!'


if __name__ == '__main__':
    main()
