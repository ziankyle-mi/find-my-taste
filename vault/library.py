"""Trusted, read-only Vault assets. Keep them separate from personal uploads."""
import wave
from array import array
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZIP_DEFLATED, ZipFile

from templates import gallery

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
TEMPLATES = ROOT / 'templates'
SITES = {
    'eclipse': ('Eclipse', 'Slow down in a dusk reading room with switchable twilight scenes.', 'manrope spacegrotesk', 'aphelion last-light'),
    'monolith': ('Monolith', 'Step through brutalist spatial studies along a live elevation scale.', 'barlowcondensed archivo ibmplexmono', 'landing cantilever still-point'),
    'corso': ('Corso', 'Browse a Swiss poster exhibition where tangent circles open the archive.', 'barlowcondensed ibmplexmono', 'still-noon redline cantilever landing offset last-watch'),
    'kobo': ('Kōbō', 'Explore an architecture studio portfolio set in concrete, cedar, and daylight.', 'instrumentserif ibmplexmono', ''),
    'flyleaf': ('Flyleaf', 'Read a letter or load a text file and set the pace.', 'instrumentserif ibmplexmono', ''),
    'kiln': ('Kiln', 'Turn tiles, swap glazes and export a square pattern.', 'archivoblack spacegrotesk', ''),
    'window-seat': ('Window Seat', 'Flip through illustrated postcards and read the notes on the back.', 'instrumentserif ibmplexmono', 'sea-line last-light first-snow'),
    'split': ('Split', 'Time a run and compare lap splits under the streetlights.', 'barlowcondensed ibmplexmono', 'redline'),
    'carbon-copy': ('Carbon Copy', 'Layer type into a two-tone poster and save a PNG.', 'archivoblack ibmplexmono', ''),
    'open-channel': ('Open Channel', 'Loop rain on glass or listen to your own audio.', 'instrumentserif ibmplexmono', 'understory'),
    'white-canvas': ('White Canvas', 'Arrange and inspect objects on a movable board.', '', ''),
    'gallery': ('Find My Taste', 'Browse desktop and phone wallpapers in a full-screen gallery.', '', ''),
}
SOUNDS = {
    'Vault latch': 'A small catch and a weighted close for locking a workspace.',
    'File tucked': 'Paper on a soft surface when a dropped file lands.',
    'Copy proof': 'Two close taps for a successful copy or export.',
    'Dial tooth': 'A short tick for a zoom increment or scrubber notch.',
    'Switch down': 'A dry switch for changing viewing modes.',
    'Print slide': 'The edge of a card slipping off the stack.',
    'Fan out': 'A handful of cards spreading into a contact sheet.',
    'Wood stop': 'A low knock at the end of a drag.',
    'Glass mark': 'A light accent for placing a marker.',
    'Rain on glass': 'A seamless window rain loop for a quiet reading view.',
}
MOTION = {
    'typewriter-loop': ('Glitch & Text', 'Type, pause, backspace, and cycle phrases with a blinking caret.'),
    'ascii-decode': ('Glitch & Text', 'Scramble ASCII glyphs before locking left-to-right into plain text.'),
    'glitch-slice': ('Glitch & Text', 'Tear a heading horizontally with dual cyan and crimson clip-path slices.'),
    'rgb-split': ('Glitch & Text', 'Snap red and cyan chromatic channels apart across titles or HUD labels.'),
    'vhs-tracking': ('Glitch & Text', 'Jolt a frame sideways with a stepped VHS tracking tear and hue shift.'),
    'terminal-type': ('Glitch & Text', 'Type a single monospace line in crisp steps with a blinking block caret.'),
    'crt-turn-on': ('Transitions', 'Expand a screen from a bright horizontal cathode beam into full view.'),
    'shutter-slit': ('Transitions', 'Cut open an image along a sharp diagonal shutter aperture.'),
    'signal-corrupt': ('Loops', 'Interrupt a calm image with sudden two-frame hacked-signal bursts.'),
    'matrix-flicker': ('Loops', 'Flicker phosphor terminal text with uneven voltage dips.'),
    'kinetic-snap': ('Motion presets', 'Whip a heading or bar into place with a sharp brutalist skew snap.'),
    'folder-lift': ('Motion presets', 'Lift a folder from the stack by its lower edge.'),
    'crop-open': ('Transitions', 'Expand a narrow crop into the full print.'),
    'print-land': ('Motion presets', 'Set a loose print flat on the canvas.'),
    'slide-in-up': ('Transitions', 'Raise the file picker from the bottom edge.'),
    'slide-in-left': ('Transitions', 'Slide the next photo into a fixed frame.'),
    'fade-in': ('Transitions', 'Reveal a caption after an image loads.'),
    'scale-down': ('Motion presets', 'Pull the gallery back when a detail opens.'),
    'float': ('Loops', 'Lift a draggable object to suggest movement.'),
    'blink': ('Loops', 'Dim and brighten a recording indicator.'),
    'pulse': ('Loops', 'Mark an active drop target.'),
}
REFERENCES = {'radio-garden':'Websites', 'hiroshige':'Images', 'title-grid':'Video',
              'atkins':'Images', 'hoverstates':'Websites'}


def export_site(slug, target):
    if slug == 'gallery':
        return gallery.export(target)
    folder = TEMPLATES / slug
    _, _, fonts, images = SITES[slug]
    with ZipFile(target, 'w', ZIP_DEFLATED) as out:
        for source in sorted(folder.iterdir()):
            if source.suffix in ('.html', '.css', '.js', '.md'):
                text = source.read_text()
                for prefix in ('../../ui/', '../../site/', '../../vault/'):
                    text = text.replace(prefix, '')
                out.writestr(source.name, text)
            elif source.suffix == '.webp' or source.name in ('inter.woff2', 'inter.txt', 'reference.png', 'cover.jpg'):
                out.write(source, source.name)
        for font in fonts.split():
            for ext in ('woff2', 'txt'):
                name = f'fonts/{font}.{ext}'
                out.write(ROOT/'ui'/name, name)
        for image in images.split():
            name = f'art/{image}.webp'
            out.write(ROOT/'site'/name, name)
        if slug == 'open-channel':
            out.write(HERE/'sfx/Rain on glass.wav', 'sfx/Rain on glass.wav')
        if slug == 'corso':
            out.write(ROOT/'ui/paper.webp', 'paper.webp')


# Build archives once per server run, outside both the public tree and the upload store.
_archives = TemporaryDirectory(prefix='aftertaste-')


def waveform(path):
    with wave.open(str(path), 'rb') as audio:
        samples = array('h', audio.readframes(audio.getnframes()))
        step = len(samples) // 48
        peaks = [max(map(abs, samples[i*step:(i+1)*step])) for i in range(48)]
        peak = max(peaks)
        return dict(peaks=[round(100 * (p / peak)**.6) for p in peaks],
                    duration=round(len(samples) / audio.getframerate(), 2))


def assets():
    items = {}

    def add(uid, path, category, note, **extra):
        meta = dict(id=uid, name=path.name, category=category, description=note,
                    size=path.stat().st_size, **extra)
        items[uid] = (path, meta)

    for slug, (title, note, _, _) in SITES.items():
        path = Path(_archives.name) / (title + '.zip')
        export_site(slug, path)
        add(slug, path, 'Templates/Website', note, preview='image/webp')
    for title, note in SOUNDS.items():
        slug = title.lower().replace(' ', '-')
        origin = 'Custom mix' if title in ('Vault latch', 'File tucked', 'Copy proof') else 'CC0'
        path = HERE/'sfx'/(title+'.wav')
        add(slug, path, 'SFX', note, sound=origin, **waveform(path))
    for slug, (group, note) in MOTION.items():
        if slug in ('folder-lift', 'crop-open', 'print-land'):
            origin = 'Original'
        elif slug == 'typewriter-loop':
            origin = 'MIT · Typed.css'
        elif slug in ('glitch-slice', 'shutter-slit'):
            origin = 'MIT · Codrops'
        elif slug in ('ascii-decode', 'terminal-type', 'matrix-flicker'):
            origin = 'MIT · Terminal'
        elif slug in ('rgb-split', 'vhs-tracking', 'crt-turn-on', 'signal-corrupt', 'kinetic-snap'):
            origin = 'MIT · Community'
        else:
            origin = 'Open Props'
        add(slug, ROOT/'ui/motion'/(slug+'.css'), 'Animations/'+group, note, motion=origin)
    add('portfolio-menu', HERE/'inspiration/Portfolio menu.png', 'Inspiration/Images',
        'A keyboard-driven portfolio. Study how the selected line changes weight against the portrait.',
        title='Portfolio menu', preview='image/png')
    for slug, group in REFERENCES.items():
        path = HERE/'inspiration'/(slug+'.md')
        title, note, link = path.read_text().strip().split('\n\n')
        add(slug, path, 'Inspiration/'+group, note, title=title[2:], url=link.split('](')[1][:-1])
    return items
