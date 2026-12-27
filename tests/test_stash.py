import io
import os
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
        for path in ['/stash', '/stash/desk.js', '/api/files']:
            self.assertEqual(c.get(path).status_code, 401)
        self.assertEqual(c.get('/.private/access-code.txt').status_code, 404)
        self.assertEqual(c.post('/api/unlock', json={'pin':'0042'}).status_code, 200)
        groups = ['Templates/Website', 'Templates/Video', 'Skills', 'SFX', 'Animations/Loops',
                  'Inspiration', 'Inspiration/Websites', 'Inspiration/Images', 'Inspiration/Video',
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
        for path in ('/api/files/kiln', '/api/files/vault-latch/preview', '/stash/motion/float.css'):
            self.assertEqual(c.get(path).status_code, 401)
        c.post('/api/unlock', json={'pin':'0042'})
        items = c.get('/api/files').json()
        self.assertEqual(Counter(i['category'].split('/')[0] for i in items),
                         {'Templates':11, 'SFX':10, 'Animations':10, 'Inspiration':6})
        self.assertEqual(sum(i.get('sound') == 'Custom mix' for i in items), 3)
        self.assertEqual(sum(i.get('motion') == 'Original' for i in items), 3)
        for item in items:
            url = '/api/files/' + item['id']
            data = c.get(url)
            self.assertEqual(data.status_code, 200)
            self.assertEqual(len(data.content), item['size'])
            if item.get('preview') == 'image/png':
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
                self.assertTrue(item['url'].startswith('https://'))
                self.assertIn(item['url'], data.text)

    def test_cooldown(self):
        for _ in range(5):
            self.assertEqual(self.client.post('/api/unlock',json={'pin':'9876'}).status_code, 401)
        self.assertEqual(self.client.post('/api/unlock',json={'pin':'0042'}).status_code,429)
