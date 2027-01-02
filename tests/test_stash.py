import io
import os
import sqlite3
import xml.etree.ElementTree as ET
import tempfile
import unittest
import wave
from collections import Counter
from pathlib import Path
from unittest.mock import patch
from zipfile import ZipFile

from fastapi.testclient import TestClient

with tempfile.TemporaryDirectory() as start, patch.dict(os.environ, STASH_PATH=start):
    Path(start, 'access-code.txt').write_text('0042')
    import server


class LibraryTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        root = Path(self.tmp.name)
        code = root / 'access-code.txt'
        code.write_text('0042')
        state = patch.multiple(server, PRIVATE=root, DB=root / 'catalog.db', CODE=code, sessions={}, attempts=[])
        state.start()
        server.initialize()
        self.addCleanup(state.stop)
        self.client = TestClient(server.app, headers={'X-Gallery': '1'})

    def test_private_files(self):
        c = self.client
        for path in ['/stash', '/stash/desk.js', '/api/files', '/api/bgm']:
            self.assertEqual(c.get(path).status_code, 401)
        self.assertEqual(c.get('/.private/access-code.txt').status_code, 404)
        self.assertEqual(c.post('/api/unlock', json={'pin':'0042'}).status_code, 200)
        groups = ['Templates/Website', 'Templates/Video', 'Templates/Design', 'Templates/Posters', 'Skills', 'SFX', 'SFX/Clicks & Taps', 'Animations/Loops',
                  'Components', *(f'Components/{group}' for group in server.library.COMPONENTS),
                  'Typography', 'Typography/Fonts', 'Typography/Pairings', 'Typography/Specimens']
        for group in groups:
            params = {'name':'demo.zip', 'category':group}
            if group.startswith('Templates'):
                pic = (server.ROOT / 'site/thumbs/last-light.webp').read_bytes()
                saved = c.post('/api/files', params=params, files={'asset':('demo.zip', b'file'), 'preview':('cover.webp',pic)})
                cover = '/api/files/'+saved.json()['id']+'/preview'
                self.assertEqual(c.get(cover).content,pic)
            else:
                saved = c.post('/api/files', params={**params,'description':'A short note'}, content=b'file')
                self.assertEqual(saved.json()['description'],'A short note')
            self.assertEqual(saved.status_code, 200)
            path = '/api/files/' + saved.json()['id']
            self.assertEqual(c.get(path).content, b'file')
        uploads = [r for r in c.get('/api/files').json() if r['id'] not in server.bundled]
        self.assertCountEqual([r['category'] for r in uploads], groups)
        c.post('/api/lock')
        self.assertEqual(c.get(path).status_code, 401)

        self.assertEqual(c.get(cover).status_code, 401)

    def test_required_details(self):
        c = self.client
        c.post('/api/unlock',json={'pin':'0042'})
        for group in ['Skills','Typography/Fonts','Templates/Website']:
            params={'category':group,'name':'test.zip'}
            self.assertEqual(c.post('/api/files',params=params,content=b'file').status_code,400)
        invalid=c.post('/api/files',params=params,files={'asset':('x',b'x'),'preview':('x.png',b'bad')})
        self.assertEqual(invalid.status_code,400)
        self.assertEqual({r['id'] for r in c.get('/api/files').json()}, set(server.bundled))

    def test_builtin_assets(self):
        c = self.client
        for path in ('/api/files/component-afterimage', '/api/files/kiln', '/api/files/vault-latch/preview', '/stash/motion/float.css'):
            self.assertEqual(c.get(path).status_code, 401)
        c.post('/api/unlock', json={'pin':'0042'})
        items = c.get('/api/files').json()
        optional = [i for i in items if i['id'].startswith('poster-') and i.get('preview')=='image/webp']
        self.assertEqual(Counter(i['category'].split('/')[0] for i in items if i not in optional),
                         {'Templates': 66, 'SFX':10, 'Animations':21, 'Components':199})
        self.assertEqual(sum(i.get('sound') == 'Custom mix' for i in items), 3)
        self.assertEqual(sum(i.get('motion') == 'Original' for i in items), 3)
        for item in items:
            url = '/api/files/' + item['id']
            data = c.get(url)
            self.assertEqual(data.status_code, 200)
            self.assertEqual(len(data.content), item['size'])
            if item.get('preview') in ('image/png', 'image/svg+xml') or item in optional:
                self.assertEqual(c.get(url+'/preview').content, data.content)
            elif item.get('preview'):
                self.assertEqual(c.get(url+'/preview').headers['content-type'], 'image/webp')
                with ZipFile(io.BytesIO(data.content)) as site:
                    self.assertIn('README.md', site.namelist())
                    self.assertNotIn(b'/stash', site.read('index.html'))
                    for name in site.namelist():
                        if name.endswith(('.html', '.js', '.css')):
                            self.assertNotIn(b'../../', site.read(name))
            elif item.get('sound'):
                self.assertEqual(c.get(url+'/preview').content, data.content)
                with wave.open(io.BytesIO(data.content)) as audio:
                    self.assertEqual(audio.getframerate(), 48000)
                    self.assertGreater(audio.getnframes(), 0)
            elif item.get('motion'):
                self.assertIn('prefers-reduced-motion', data.text)
                self.assertIn('@keyframes at-'+item['id'], data.text)
            else:
                self.assertTrue(item['category'].startswith('Components/'))

    def test_private_extras(self):
        c = self.client
        paths = ['/stash/videos.js', '/stash/skills.js', '/stash/sfx/index.json',
                 '/stash/skills/icon-workshop/SKILL.md', '/stash/sfx/soft-select.wav', '/stash/posters/index.json']
        for path in paths:
            self.assertEqual(c.get(path).status_code, 401)
        self.assertEqual(c.head('/stash/skills.js').status_code, 401)
        c.post('/api/unlock', json={'pin':'0042'})
        self.assertEqual(c.head('/stash/skills.js').status_code, 200)
        page = c.get('/stash').text
        self.assertIn('id="mute"', page)
        self.assertIn('/stash/bgm.js', page)
        self.assertEqual(c.get('/api/bgm').status_code, 404)
        (server.PRIVATE / 'jane.mp3').write_bytes(b'ID3demo')
        self.assertEqual(c.get('/api/bgm').content, b'ID3demo')
        (server.PRIVATE / 'jane.mp3').unlink()
        for script in paths[:2]:
            self.assertLess(page.index(script), page.index('/stash/desk.js'))
            self.assertIn('no-store', c.get(script).headers['cache-control'])
        for slug in ['android-ui-review','campus-writer','exam-reviewer','icon-workshop','roblox-playtest','trace-my-code']:
            self.assertIn('name: '+slug, c.get('/stash/skills/'+slug+'/SKILL.md').text)
        sounds = c.get('/stash/sfx/index.json').json()
        self.assertEqual(len(set(s['id'] for s in sounds)),45)
        for sound in sounds:
            self.assertIn(sound['group'], server.library.SFX_GROUPS)
            self.assertTrue(sound['origin'])
            data = c.get('/stash/sfx/'+sound['id']+'.wav').content
            self.assertEqual(len(data),sound['size'])
            self.assertEqual(len(sound['peaks']),48)
            with wave.open(io.BytesIO(data)) as audio:
                self.assertEqual(audio.getframerate(),48000)
                self.assertAlmostEqual(audio.getnframes()/48000,sound['duration'],places=2)

    def test_designs_with_stale_catalog(self):
        c = self.client
        base = '/stash/designs/'
        self.assertEqual(c.get(base+'index.json').status_code, 401)
        self.assertEqual(c.get(base+'axis.svg').status_code, 401)
        c.post('/api/unlock', json={'pin':'0042'})
        self.assertEqual(c.get(base+'pulo.svg').status_code, 404)
        self.assertEqual(c.get('/api/files/pulo').status_code, 404)
        with patch.object(server, 'bundled', {}):
            self.assertEqual(c.get('/api/files').json(), [])
            index = c.get(base+'index.json').json()
            self.assertEqual(list(index), ['axis','tsuru','in-bloom','loop-line',
                                           'slipstream','tide-tables','kanto','night-shift'])
            for slug in index:
                image = c.get(base+slug+'.svg')
                self.assertEqual(image.status_code, 200)
                self.assertEqual(image.headers['content-type'], 'image/svg+xml')
                self.assertEqual(ET.fromstring(image.content).tag, '{http://www.w3.org/2000/svg}svg')

    def test_template_sections(self):
        c = self.client
        prints = '/stash/posters/prints/'
        self.assertEqual(c.get(prints + 'index.json').status_code, 401)
        self.assertEqual(c.get(prints + 'No-Answer.png').status_code, 401)
        self.assertEqual(c.get('/api/files/dagat/preview').status_code, 401)
        self.assertEqual(c.get('/api/files/axis/preview').status_code, 401)
        c.post('/api/unlock', json={'pin':'0042'})
        items = c.get('/api/files').json()
        designs = [i for i in items if i['category'] == 'Templates/Design']
        self.assertEqual([i['title'] for i in designs], [
            'Axis', 'Tsuru', 'In Bloom', 'Loop Line',
            'Slipstream', 'Tide Tables', 'Kanto Coffee', 'Night Shift',
        ])
        for design in designs:
            url = '/api/files/' + design['id']
            preview = c.get(url + '/preview')
            self.assertEqual(preview.headers['content-type'], 'image/svg+xml')
            self.assertIn('sandbox', preview.headers['content-security-policy'])
            self.assertIn('attachment', c.get(url).headers['content-disposition'])
            svg = ET.fromstring(preview.content)
            self.assertEqual(svg.tag, '{http://www.w3.org/2000/svg}svg')
            self.assertTrue(svg.findall('.//{*}text'))
            self.assertFalse(svg.findall('.//{*}script'))
            for link in svg.findall('.//{*}use'):
                ref = link.attrib['{http://www.w3.org/1999/xlink}href']
                self.assertTrue(ref.startswith('#'))
                self.assertIsNotNone(svg.find(f".//*[@id='{ref[1:]}']"))

        posters = [i for i in items if i['category'] == 'Templates/Posters' and i['preview']=='image/png']
        self.assertEqual([i['title'] for i in posters], [
            'No Answer', 'High Water',
            'GTA IV', 'GTA San Andreas',
            'Shuto Stage 4', 'One Punch Man', 'Switch Off', 'Whale Waters',
            'Who Gets Shade?', 'Huling Biyahe', 'Dagat', 'Sipa',
        ])
        for entry in c.get(prints + 'index.json').json():
            source = c.get(prints + entry['name']).content
            self.assertEqual(len(source), entry['size'])
            self.assertEqual(source, c.get('/api/files/' + entry['id']).content)
        for poster in posters:
            url = '/api/files/' + poster['id']
            self.assertEqual(c.get(url + '/preview').headers['content-type'], 'image/png')
            with server.Image.open(io.BytesIO(c.get(url).content)) as image:
                self.assertIn(image.size, {(1024, 1536), (2000, 2500)})
                image.verify()

        sites = {i['id'] for i in items if i['category'] == 'Templates/Website'}
        self.assertEqual(len(sites), 46)
        self.assertNotIn("liyue", sites)
        self.assertTrue({'spiral', 'storybook'} <= sites)
        for single_slug, count in (('spiral', 6), ('storybook', 6)):
            with ZipFile(io.BytesIO(c.get('/api/files/' + single_slug).content)) as site:
                names = set(site.namelist())
                self.assertIn('index.html', names)
                self.assertEqual(sum(name.startswith('assets/') for name in names), count)
        self.assertNotIn('still', sites)
        for slug, art in {
            'mori': ['matcha', 'latte', 'berry', 'espresso'],
            'yuno': ['crown'],
            'sumeru': ['assets/dream','assets/spot4','assets/2','assets/spot5'],
            'kamera': [],
            'measure': [],
            'offcut': ['0', '1', '2'],
            'itadakimasu': ['bowl', 'toppings', 'paper'],
            'habitat': ['all', '0', '1', '2', '3', 'view0', 'view1', 'view2'],
            'tattler': ['paper'],
            'stillwater': ['cove-hero', 'work-kestrel', 'work-taller'],
            'solar-atlas': ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'stars', 'sun'],
            'below': ['surface', 'jelly', 'turtle', 'squid', 'angler', 'octopus', 'snailfish', 'floor'],
            'pocket-playground': ['title', 'avatar', 'flower', 'marble', 'cherries', 'spring', 'die', 'yarn', 'clip', 'plane'],
            'pocket-cinema': ['audience'],
            'solstice-radio': ['landscape'],
            'one-piece': ['luffy', 'zoro', 'nami', 'usopp', 'sanji', 'chopper', 'robin', 'franky', 'brook', 'jinbe', 'sunny', 'flag'],
            'last-bell': ['wordmark', 'street', 'lash', 'geist', 'celeste', 'ivy', 'victor', 'doorman'],
            'borough-08': ['docks', 'train', 'store', 'bridge'],
            'side-b': ['tape', 'cd', 'sampler', 'radio', 'phones'],
            'slide-table': ['pavilion', 'rotary', 'gallery', 'refraction'],
            'canvas-folio': ['liquid-glass', 'precision-stylus', 'audio-pods', 'optical-prism', 'titanium-watch', 'aluminum-dial'],
            'desk-days': ['desk', 'art/sea-line', 'art/first-snow', 'art/spin-cycle'],
            'blue-hour': ['sky', 'art/undertow', 'art/kingfisher', 'art/bivouac'],
            'night-clerk': ['hotel', 'lift'],
            'stride': ['walk', 'trot', 'gallop', 'paper'],
            'mise': ['mise'],
            'breakline': ['breakline'],
            'lantern': ['lantern'],
            'orbit': [],
            'niwa': ['pine', 'elm', 'juniper', 'maple', 'cascade'],
            'kitefall': ['kitefall', 'shelf'],
            'flyway': ['flyway', 'flyway-phone']
        }.items():
            self.assertIn(slug, sites)
            with ZipFile(io.BytesIO(c.get('/api/files/' + slug).content)) as site:
                names = set(site.namelist())
                self.assertTrue({'index.html', 'style.css', slug + '.js'} <= names)
                self.assertTrue({name + '.webp' for name in art} <= names)
                if slug == 'mori':
                    self.assertTrue({'mark.svg', 'fonts/instrumentserif.woff2', 'fonts/ibmplexmono.woff2'} <= names)
                    for drink in art:
                        self.assertIn(f'src="{drink}.webp"', site.read('index.html').decode())
                        with server.Image.open(io.BytesIO(site.read(drink + '.webp'))) as portrait:
                            self.assertEqual(portrait.width, portrait.height)
                            self.assertIn('A', portrait.getbands())
                if slug == 'kamera':
                    self.assertTrue({'scenery.js', 'assets/mech-click.wav', 'fonts/newsreader.woff2', 'fonts/ibmplexmono.woff2'} <= names)
                    self.assertEqual(site.read('scenery.js').count(b'data:image/webp;base64,'), 9)
                if slug == 'measure':
                    self.assertEqual(sum(n.startswith('assets/') and n.endswith('.webp') for n in names), 31)
                if slug == 'tattler':
                    self.assertFalse(any(name.startswith('press/') for name in names))
                    self.assertEqual(c.get('/stash/websites/tattler/press/g0.webp').status_code, 200)
                if slug == 'habitat':
                    self.assertIn('assets/rain.wav', names)
                if slug == 'itadakimasu':
                    self.assertTrue({'assets/bowl.wav', 'assets/slip.wav', 'assets/tick.wav'} <= names)
                if slug == 'stillwater':
                    self.assertTrue({'work-verbena.svg', 'work-monad.svg', 'work-meridian.svg', 'work-lumen.svg', 'fonts/kalam.woff2', 'fonts/ibmplexmono.woff2'} <= names)
                if slug == 'lantern':
                    self.assertIn('sfx/Rain on glass.wav', names)
                if slug == 'flyway':
                    self.assertNotIn('art/redline.webp', names)
                    for folder in ('art/', 'phone/', 'thumbs/'):
                        self.assertEqual(sum(name.startswith(folder) for name in names), 17)

    def test_wallpaper_editions(self):
        c = self.client
        c.post('/api/unlock', json={'pin':'0042'})
        with ZipFile(io.BytesIO(c.get('/api/files/gallery').content)) as gallery:
            script = gallery.read('gallery.js').decode()
            self.assertNotIn('AI-generated', script)
            for folder in ('art', 'phone', 'thumbs'):
                self.assertEqual(sum(name.startswith(folder+'/') for name in gallery.namelist()), 25)
                for slug in ('spin-cycle', 'bivouac', 'kingfisher', 'persimmon', 'solstice', 'breakwater', 'refraction'):
                    name = f'{folder}/{slug}.webp'
                    self.assertRegex(script, f"'{slug}'.*'ziankyle'")
                    asset = c.get('/'+name)
                    self.assertEqual(asset.status_code, 200)
                    self.assertEqual(gallery.read(name), asset.content)
                    with server.Image.open(io.BytesIO(asset.content)) as image:
                        self.assertEqual(image.format, 'WEBP')
                        self.assertEqual(image.height > image.width, folder == 'phone')
                        image.verify()

    def test_components(self):
        c = self.client
        c.post('/api/unlock', json={'pin':'0042'})
        components = [i for i in c.get('/api/files').json() if i['category'].startswith('Components/')]
        self.assertEqual(Counter(i['category'].split('/')[1] for i in components),
                         {group:len(slugs) for group,slugs in server.library.COMPONENTS.items()})
        self.assertEqual(len(components), 199)
        self.assertEqual(len(server.library.COMPONENT_NOTES), 47)
        self.assertTrue(all(i['description'] for i in components
                            if i['id'].removeprefix('component-') in server.library.COMPONENT_NOTES))
        for item in components:
            with self.subTest(name=item['name']):
                data = c.get('/api/files/' + item['id'])
                self.assertEqual(data.status_code, 200)
                self.assertEqual(item['component'], data.text)
                self.assertNotIn('<audio', data.text)
                if item['name'].endswith('.svg'):
                    self.assertEqual(ET.fromstring(data.text).tag, '{http://www.w3.org/2000/svg}svg')
                    self.assertIn('currentColor', data.text)
                else:
                    self.assertTrue(item['name'].endswith('.html'))
                    self.assertIn('<style>', data.text)

    def test_component_uploads_and_old_references(self):
        c = self.client
        c.post('/api/unlock', json={'pin':'0042'})
        params = {'category':'Components/Buttons', 'name':'demo.html'}
        upload = c.post('/api/files', params=params, content=b'<button>Test</button>').json()
        with sqlite3.connect(server.DB) as db:
            db.execute("INSERT INTO files VALUES ('legacy','old.md','Inspiration/Websites',3)")
        db.close()
        items = {i['id']: i for i in c.get('/api/files').json()}
        self.assertNotIn('component', items[upload['id']])
        self.assertEqual(items['legacy']['category'], 'Other')
        self.assertEqual(c.post('/api/files', params={**params,'category':'Inspiration'}, content=b'x').status_code,400)

    def test_cooldown(self):
        for _ in range(5):
            self.assertEqual(self.client.post('/api/unlock',json={'pin':'9876'}).status_code, 401)
        self.assertEqual(self.client.post('/api/unlock',json={'pin':'0042'}).status_code,429)
