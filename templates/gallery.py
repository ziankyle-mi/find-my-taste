"""Export the original wallpaper gallery as a standalone site."""
import re
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

here = Path(__file__).parent
site = here.parent / 'site'


def export(target):
    html = (site/'index.html').read_text().split('  <dialog id="access"')[0] + '</body>\n</html>\n'
    html = re.sub(r'gallery\.js\?v=\d+', 'gallery.js', html)
    html = html.replace('?v=4k', '')
    html = re.sub(r'  <link rel="preload".*?\n', '', html)
    html = html.replace('<button class="brand" aria-haspopup="dialog">', '<a class="brand" href="./index.html">').replace('</button>', '</a>', 1)
    css = (site/'gallery.css').read_text().split('#access{')[0]
    js = (site/'gallery.js').read_text()
    js = js[:js.index('const access =')] + js[js.index('let startPoint'):]
    js = js.replace("const ASSET_V = '?v=4k'", "const ASSET_V = ''")
    for token in ('/api/', '/stash', 'access-code', 'id="pin"'):
        assert token not in html + css + js
    with ZipFile(target, 'w', ZIP_DEFLATED) as out:
        for name, content in [('index.html', html), ('gallery.css', css), ('gallery.js', js)]:
            out.writestr(name, content)
        for name in ['favicon.svg', 'tabler.txt', 'fonts/inter.woff2', 'fonts/inter.txt', 'fonts/serif.woff2', 'fonts/instrumentserif.txt']:
            out.write(site/name, name)
        for slug in re.findall(r"""^\s*\[['"]([a-z0-9-]+)['"],""", js, re.MULTILINE):
            for folder in ['art', 'phone', 'thumbs']:
                name = f'{folder}/{slug}.webp'
                out.write(site/name, name)
        out.writestr('README.md', '''# Find My Taste

Extract all files and open index.html. You can also publish this directory on a static web host.

Edit works at the top of gallery.js. Each entry starts with the image filename without its extension, title, alt text, horizontal focal point in percent and the two contrast settings for the header and footer. Use matching WebP filenames in art, phone and thumbs. Edit the initial image, title, author and metadata in index.html as well.

Use the arrow keys or swipe across the artwork. Desktop and Phone switch both preview and download. All works opens the full collection.

Keep font licenses and tabler.txt with copies of the template.
''')


if __name__ == '__main__':
    export(here/'Find My Taste.zip')
