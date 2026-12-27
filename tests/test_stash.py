import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from fastapi.testclient import TestClient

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
        self.assertEqual(len(c.get('/api/files').json()), len(groups))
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
        self.assertEqual(c.get('/api/files').json(),[])

    def test_cooldown(self):
        for _ in range(5):
            self.assertEqual(self.client.post('/api/unlock',json={'pin':'9876'}).status_code, 401)
        self.assertEqual(self.client.post('/api/unlock',json={'pin':'0042'}).status_code,429)
