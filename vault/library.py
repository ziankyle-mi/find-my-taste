"""Trusted, read-only Vault assets. Keep them separate from personal uploads."""
import json
import wave
from array import array
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZIP_DEFLATED, ZipFile

from templates import gallery

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
TEMPLATES = ROOT / 'templates'
WEB = ROOT / 'ui' / 'websites'
LIVE_SITES = json.loads((WEB / 'index.json').read_text(encoding='utf-8'))
SITES = {
    **LIVE_SITES,
    'mise': ('Mise', 'Scale a lemon pasta recipe to the table and cook it one step at a time.', 'instrumentserif archivo', ''),
    'breakline': ('Breakline', 'Build a personal screening schedule at a coastal surf film festival.', 'barlowcondensed archivo ibmplexmono', ''),
    'lantern': ('Lantern', 'Set a focus timer above a pixel-art corner shop with optional rain sounds.', 'ibmplexmono', ''),
    'orbit': ('Orbit', 'Draw geometric prints with three sliders and save the result as an editable SVG.', 'archivoblack spacegrotesk', ''),
    'kitefall': ('Kitefall', 'Pick a game from seven illustrated boxes and save a Play Later list.', 'barlowcondensed archivoblack ibmplexmono', ''),
    'niwa': ('Niwa', 'Choose a bonsai, save favorites and compare two trees side by side.', 'instrumentserif archivo', ''),
    'flyway': ('Flyway', 'Browse 18 wallpapers along a curved strip and download desktop or phone editions.',
               'archivoblack archivo', 'landing last-light sea-line first-snow still-point undertow understory '
               'offset aphelion still-noon cantilever capillary night-before-the-exam artists-luncheon '
               'blue-room summer-evening last-watch'),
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
    'gallery': ('Find My Taste', 'Browse 25 desktop and phone wallpapers in a full-screen gallery.', '', ''),
}
DESIGN_DIR = ROOT/'ui'/'designs'
DESIGNS = json.loads((DESIGN_DIR/'index.json').read_text(encoding='utf-8'))
PRINT_DIR = ROOT/'ui'/'posters'/'prints'
PRINTS = json.loads((PRINT_DIR/'index.json').read_text(encoding='utf-8'))
POSTERS = {
    'gta-iv': ('GTA IV', 'A 2008 Liberty City print ad pairing gritty warm-toned Niko Bellic against overcast Hudson silver-slate fog and Broker Bridge.'),
    'gta-san-andreas': ('GTA San Andreas', 'A minimalist Swiss editorial print ad over Grove Street sunset with a sharp matte black footer and three PS2 stills.'),
    'shuto-stage-4': ('Shuto Stage 4', 'A 1999 Tokyo expressway racing guidebook cover with a 3D GT driver and arcade stills.'),
    'one-punch-man': ('One Punch Man', 'Halftone ink punch breaking forward on warm aged manga newsprint.'),
    'switch-off': ('Switch Off', 'A yellow streetlight cone cuts across a quiet firefly night.'),
    'whale-waters': ('Whale Waters', 'A humpback whale glides beneath the hull of a cargo ship.'),
    'who-gets-shade': ('Who Gets Shade?', 'Commuters share a sliver of shade in the midday heat.'),
    'huling-biyahe': ('Huling Biyahe', 'A rainy ride home in the last jeepney.'),
    'dagat': ('Dagat', 'One red fish swims against a school of silver sardines.'),
    'sipa': ('Sipa', 'A street game caught at the height of a kick.'),
}
SFX_GROUPS = ('Clicks & Taps', 'Toggles & Sliders', 'Panels & Motion', 'Feedback & Alerts', 'Ambience')
SOUNDS = {
    'Glass mark': ('Clicks & Taps', 'A light accent for placing a pin, marker, or bookmark.'),
    'Switch down': ('Toggles & Sliders', 'A dry switch for changing viewing modes.'),
    'Dial tooth': ('Toggles & Sliders', 'A short tick for a zoom increment or scrubber notch.'),
    'Vault latch': ('Toggles & Sliders', 'A small catch and a weighted close for locking a workspace.'),
    'File tucked': ('Panels & Motion', 'Paper on a soft surface when a dropped file lands.'),
    'Print slide': ('Panels & Motion', 'The edge of a card slipping off the stack.'),
    'Fan out': ('Panels & Motion', 'A handful of cards spreading into a contact sheet.'),
    'Wood stop': ('Panels & Motion', 'A low knock at the end of a drag or scroll boundary.'),
    'Copy proof': ('Feedback & Alerts', 'Two close taps for a successful copy or export.'),
    'Rain on glass': ('Ambience', 'A seamless window rain loop for a quiet reading view.'),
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
COMPONENTS = {
    'Logos': ('afterimage', 'press', 'meridian', 'pinwheel', 'folio', 'overpass',
              'tideline', 'seedbank', 'quoin', 'umbra', 'reedbed',
              'caldera', 'broadsheet', 'pipfruit', 'turnstile', 'lockpool', 'sundial', 'starling',
              'keycut', 'cairn', 'ligature', 'spillway', 'spindle', 'flint', 'bellfoundry',
              'fieldgate', 'anemone', 'plummet', 'saltpan', 'porthole', 'kickturn', 'grainmill',
              'cartridge', 'tessera', 'blackcap', 'windlass'),
    'SVG icons': ('crop-frame', 'focus-point', 'bezier', 'split-view', 'type-scale', 'layers',
                  'film-strip', 'waveform', 'eyedropper', 'grid-snap', 'keyframe', 'export-frame',
                  'search', 'close', 'copy', 'check', 'download', 'external-link',
                  'sun', 'moon', 'play', 'pause', 'volume', 'volume-mute',
                  'mute-flatline', 'mute-vinyl', 'mute-cage', 'theme-eclipse',
                  'loading-hourglass', 'home-arch', 'bookmark-ribbon', 'spark-prism',
                  'home', 'user', 'bell', 'mail', 'calendar', 'clock', 'folder', 'upload',
                  'link', 'eye', 'eye-off', 'edit-pen', 'plus', 'arrow-up-right', 'chevron-down', 'terminal',
                  'menu', 'lock', 'filter', 'share', 'trash', 'settings'),
    'Navigation': ('section-index', 'page-stepper', 'view-switch', 'command-bar', 'pill-tabs', 'breadcrumb-trail', 'workspace-switcher', 'sidebar-workspace', 'route-history', 'wizard-flow'),
    'Type effects': ('type-shift', 'ink-sweep', 'scramble-hover', 'split-reveal', 'type-specimen-controls', 'reading-preferences', 'expandable-description'),
    'Galleries': ('print-stack', 'contact-sheet', 'film-loupe', 'swatch-deck', 'asset-picker', 'gallery-layout-switch', 'gallery-keyboard'),
    'Sliders': ('before-after', 'number-scrub', 'exposure', 'detent-slider', 'dual-range', 'aspect-ratio-tool', 'opacity-layer', 'equalizer-bands', 'dual-axis-position'),
    'Loading': ('shutter', 'orbit-loader', 'skeleton-card', 'progress-bar', 'pulse-dots', 'task-queue-progress', 'file-read-progress'),
    'Buttons': ('save-mark', 'ink-toggle', 'stamp', 'quantity', 'copy-chip', 'hold-confirm', 'magnetic-pill', 'undo-delete', 'async-submit', 'split-action'),
    'Cursors': ('viewfinder', 'spotlight', 'crosshair-coords', 'snap-grid-position'),
    'Inputs': ('search-field', 'otp-pin', 'tag-input', 'file-dropzone', 'select-menu', 'toggle-row', 'color-swatch-input', 'segmented-stepper', 'date-strip', 'searchable-combobox', 'multi-select-filter', 'inline-edit-field', 'shortcut-recorder', 'character-limit-field', 'password-reveal', 'time-range-picker', 'text-find-replace', 'file-inspector', 'validated-form'),
    'Overlays': ('toast-stack', 'sheet-drawer', 'popover-menu', 'command-palette', 'confirm-modal', 'context-menu', 'hover-tooltip', 'floating-dock', 'notification-center', 'guided-tour', 'property-inspector', 'keyboard-shortcut-help'),
    'Data & Lists': ('sortable-table', 'accordion-list', 'metric-strip', 'spec-grid', 'filter-list', 'activity-timeline', 'kanban-card', 'bulk-selection-table', 'editable-data-table', 'file-tree', 'reorder-list', 'kanban-board-transfer', 'activity-log-filter', 'chart-period-switch', 'list-pagination'),
    'Media': ('audio-scrubber', 'lightbox-zoom', 'video-chapter-bar', 'aspect-frame', 'drawing-pad', 'image-fit-preview', 'crop-preview-tool', 'frame-stepper', 'playback-rate-control'),
}

COMPONENT_NOTES = {
    'workspace-switcher': 'Switch projects and retain independent selected states.',
    'sidebar-workspace': 'Responsive project sidebar with selectable sections and collapse control.',
    'route-history': 'Forward/back history for local view navigation, with disabled end states.',
    'wizard-flow': 'Move through a three-step workflow with validation and a final summary.',
    'type-specimen-controls': 'Adjust real text size, weight, and tracking in a live typography specimen.',
    'reading-preferences': 'Change text size and reading measure without losing the content.',
    'expandable-description': 'Expandable long text with an accessible expanded state and no layout hacks.',
    'asset-picker': 'Select multiple local design assets with a live selection count.',
    'gallery-layout-switch': 'Switch an original asset collection between usable grid and list layouts.',
    'gallery-keyboard': 'Browse an asset carousel with next, previous and arrow keys.',
    'aspect-ratio-tool': 'Preview output crop ratios with an actual aspect-ratio constraint.',
    'opacity-layer': 'Control actual layer opacity while comparing foreground and background.',
    'equalizer-bands': 'Adjust and reset five independent audio EQ parameters for a settings UI.',
    'dual-axis-position': 'Set an X/Y transform with two linked controls and a live position preview.',
    'undo-delete': 'Delete a local item, restore it with undo, and reset the demo.',
    'async-submit': 'Model pending and complete states during a local asynchronous save.',
    'split-action': 'Primary action plus alternate modes with keyboard-friendly native controls.',
    'task-queue-progress': 'Start, cancel, and restart a sequential progress queue for local jobs.',
    'file-read-progress': 'Read a user-selected local file and report actual byte progress.',
    'snap-grid-position': 'Drag a movable object onto grid cells or reposition it with arrow keys.',
    'searchable-combobox': 'Filter options and choose an item with keyboard or pointer.',
    'multi-select-filter': 'Select multiple filters and clear them in one operation.',
    'inline-edit-field': 'Edit text in place with Enter to save and Escape to cancel.',
    'shortcut-recorder': 'Capture a keyboard shortcut, reject modifier-only keys and reset the binding.',
    'character-limit-field': 'Enforce a text limit, count characters live and offer a clear action.',
    'password-reveal': 'Reveal or hide a locally typed password with accessible control state.',
    'time-range-picker': 'Validate a start/end schedule and calculate its duration in real time.',
    'text-find-replace': 'Find and replace literal text locally with a live match count.',
    'file-inspector': 'Inspect the name, MIME type and size of a selected local file.',
    'validated-form': 'Validate a name and email using native form constraints and show a local completion state.',
    'bulk-selection-table': 'Select rows individually or all at once, with accessible indeterminate state.',
    'editable-data-table': 'Edit numeric table cells and calculate the total instantly.',
    'file-tree': 'Expand nested folders and select a visible file path.',
    'reorder-list': 'Reorder a list with explicit up/down controls that also work by keyboard.',
    'kanban-board-transfer': 'Move tasks between real board columns and display live counts.',
    'activity-log-filter': 'Filter event history by status and append a new local event.',
    'chart-period-switch': 'Compare a sample time series across periods with a real rendered bar chart.',
    'list-pagination': 'Paginate a local collection and display the visible item range.',
    'notification-center': 'Mark individual notifications read or clear the local inbox.',
    'guided-tour': 'Step through a compact product tour with previous, next and dismiss.',
    'property-inspector': 'Inspect and edit a visual object’s width and rotation using a side panel.',
    'keyboard-shortcut-help': 'Search an indexed shortcut reference and collapse the help panel.',
    'drawing-pad': 'Draw with pointer or touch on a canvas, change ink, and clear the result.',
    'image-fit-preview': 'Preview responsive image cover/contain behavior with an original geometric sample.',
    'crop-preview-tool': 'Choose a crop frame, adjust image position, and preview the actual clipping.',
    'frame-stepper': 'Step through original motion frames or play/pause with real timing.',
    'playback-rate-control': 'Change the real playback speed and pause an original motion sample.',
}


def export_site(slug, target):
    if slug == 'gallery':
        return gallery.export(target)
    folder = WEB / slug if slug in LIVE_SITES else TEMPLATES / slug
    _, _, fonts, images = SITES[slug]
    with ZipFile(target, 'w', ZIP_DEFLATED) as out:
        for source in sorted(folder.iterdir()):
            if source.suffix in ('.html', '.css', '.js', '.md'):
                text = source.read_text()
                if slug in LIVE_SITES:
                    text = text.replace('../../fonts/', 'fonts/').replace('../../paper.webp', 'paper.webp')
                    text = text.replace('../../../art/', 'art/')
                for prefix in ('../../ui/', '../../site/', '../../vault/'):
                    text = text.replace(prefix, '')
                out.writestr(source.name, text)
            elif source.suffix in ('.webp', '.svg', '.jpg', '.jpeg', '.png', '.json') or source.name in ('inter.woff2', 'inter.txt', 'reference.png', 'cover.jpg'):
                out.write(source, source.name)
            elif source.is_dir() and source.name == 'assets':
                for asset in sorted(source.iterdir()):
                    if asset.is_file() and not asset.is_symlink():
                        out.write(asset, f'assets/{asset.name}')
        for font in fonts.split():
            for ext in ('woff2', 'txt'):
                name = f'fonts/{font}.{ext}'
                out.write(ROOT/'ui'/name, name)
        variants = ('art', 'phone', 'thumbs') if slug == 'flyway' else ('art',)
        for image in images.split():
            for variant in variants:
                name = f'{variant}/{image}.webp'
                out.write(ROOT/'site'/name, name)
        if slug in ('open-channel', 'lantern'):
            out.write(HERE/'sfx/Rain on glass.wav', 'sfx/Rain on glass.wav')
        if slug in ('corso', 'stride', 'itadakimasu', 'tattler'):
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
    for slug, (title, note) in DESIGNS.items():
        path = DESIGN_DIR/(slug + '.svg')
        add(slug, path, 'Templates/Design', note, title=title, preview='image/svg+xml')
    for poster in PRINTS:
        add(poster['id'], PRINT_DIR/poster['name'], 'Templates/Posters', poster['description'],
            title=poster['title'], preview='image/png')
    for slug, (title, note) in POSTERS.items():
        path = TEMPLATES/'posters'/(slug.title() + '.png')
        add(slug, path, 'Templates/Posters', note, title=title, preview='image/png')
    # Optional originals dropped into the local poster folders.
    poster_dir = ROOT/'ui'/'posters'
    poster_index = poster_dir/'index.json'
    poster_meta = {}
    if poster_index.is_file():
        for entry in json.loads(poster_index.read_text(encoding='utf-8')):
            poster_meta[entry['name']] = entry
            path = poster_dir/entry['name']
            if entry.get('preview') == 'image/webp' and path.is_file() and not path.is_symlink():
                add('poster-'+path.stem, path, 'Templates/Posters', entry.get('description', ''),
                    title=entry.get('title', path.stem), preview='image/webp')
    for path in sorted((TEMPLATES/'posters').glob('*.webp')):
        if path.is_file() and not path.is_symlink() and 'poster-'+path.stem not in items:
            info = poster_meta.get(path.name, {})
            add('poster-'+path.stem, path, 'Templates/Posters', info.get('description', ''),
                title=info.get('title', path.stem), preview='image/webp')
    for title, (group, note) in SOUNDS.items():
        slug = title.lower().replace(' ', '-')
        origin = 'Custom mix' if title in ('Vault latch', 'File tucked', 'Copy proof') else 'CC0'
        path = HERE/'sfx'/(title+'.wav')
        add(slug, path, 'SFX/'+group, note, sound=origin, **waveform(path))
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
    # Only these bundled files get executable previews. Uploads stay downloads.
    for group, slugs in COMPONENTS.items():
        extension = '.svg' if group in ('Logos', 'SVG icons') else '.html'
        for slug in slugs:
            path = HERE/'components'/(slug + extension)
            add('component-'+slug, path, 'Components/'+group, COMPONENT_NOTES.get(slug, ''),
                title=slug.replace('-', ' ').capitalize(), component=path.read_text())
    return items
