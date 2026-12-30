"""Check production-critical static routes, links and directory integrity."""
import json
from html.parser import HTMLParser
from pathlib import Path
import unittest
from urllib.parse import unquote, urlsplit
from xml.etree import ElementTree as ET

ROOT=Path(__file__).resolve().parent.parent

class Document(HTMLParser):
    def __init__(self,path):
        super().__init__(); self.path=path; self.links=[]; self.ids=[]; self.canonicals=[]; self.h1=0; self.suppliers=[]; self.script_types=[]
        self.feed(path.read_text())
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if 'id' in a: self.ids.append(a['id'])
        if tag=='h1': self.h1+=1
        if tag in ['a','link','script','img']:
            for key in ['href','src']:
                if key in a: self.links.append(a[key])
        if tag=='link' and a.get('rel')=='canonical': self.canonicals.append(a.get('href'))
        if 'data-supplier' in a: self.suppliers.append(a['data-supplier'])

class SiteTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.documents={p:Document(p) for p in ROOT.rglob('*.html') if not any(part.startswith('.') for part in p.relative_to(ROOT).parts)}
    def test_every_internal_link_and_anchor_resolves(self):
        for path,doc in self.documents.items():
            for link in doc.links:
                u=urlsplit(link)
                if u.scheme or u.netloc: continue
                target=ROOT/unquote(u.path).lstrip('/') if u.path.startswith('/') else path.parent/unquote(u.path)
                if not u.path: target=path
                if target.is_dir(): target=target/'index.html'
                self.assertTrue(target.is_file(),f'{path.relative_to(ROOT)} links to missing {link}')
                if u.fragment and target.suffix=='.html':
                    self.assertIn(unquote(u.fragment),self.documents[target].ids,f'Broken fragment: {link} in {path}')
    def test_page_semantics(self):
        for path,doc in self.documents.items():
            self.assertEqual(doc.h1,1,str(path))
            self.assertEqual(len(doc.ids),len(set(doc.ids)),f'Duplicate IDs: {path}')
            self.assertEqual(len(doc.canonicals),1,str(path))
            self.assertIn('id="main-content"',path.read_text())
    def test_directory_and_profiles_preserve_all_unique_records(self):
        suppliers=json.loads((ROOT/'data/suppliers.json').read_text())
        ids=[s['id'] for s in suppliers]
        self.assertEqual(len(ids),43)
        self.assertEqual(len(ids),len(set(ids)))
        self.assertCountEqual(self.documents[ROOT/'directory/index.html'].suppliers,ids)
        for s in suppliers:
            p=ROOT/f'suppliers/{s["id"]}/index.html'
            self.assertTrue(p.exists())
            self.assertIn('Awaiting independent review',p.read_text())
            self.assertTrue(s['categories'])
        self.assertEqual(len(list((ROOT/'suppliers').glob('*/index.html'))),len(ids))
    def test_camera_and_lighting_are_separate(self):
        camera_ids=self.documents[ROOT/'camera-rentals/index.html'].suppliers
        self.assertNotIn('sparkys',camera_ids)
        self.assertNotIn('mbse',camera_ids)
        self.assertIn('inspired-image',camera_ids)
    def test_sitemap_covers_generated_pages(self):
        ns={'s':'http://www.sitemaps.org/schemas/sitemap/0.9'}
        urls=[el.text for el in ET.parse(ROOT/'sitemap.xml').findall('s:url/s:loc',ns)]
        self.assertEqual(len(urls),len(self.documents)-1)
        self.assertEqual(len(urls),len(set(urls)))
        for url in urls:
            target=ROOT/urlsplit(url).path.lstrip('/')/'index.html'
            self.assertTrue(target.exists(),url)
        self.assertNotIn('https://www.vancouverfilmdept.com/404.html',urls)
    def test_enquiry_has_explicit_email_delivery_and_no_get_submission(self):
        html=(ROOT/'contact/index.html').read_text()
        self.assertIn('data-brief-form class="brief-form" hidden',html)
        self.assertIn('Nothing has been sent.',html)
        self.assertIn('vancouverfilmdept@gmail.com',html)
        self.assertIn('data-brief-output readonly',html)
        script=(ROOT/'assets/site.js').read_text()
        self.assertNotIn('generate_lead',script)
        self.assertIn('end.setCustomValidity',script)
        self.assertNotIn('localStorage.setItem(\'vfd-brief',script)
    def test_social_image_is_real_png(self):
        self.assertTrue((ROOT/'assets/social-card.png').read_bytes().startswith(b'\x89PNG\r\n\x1a\n'))

if __name__=='__main__': unittest.main()
