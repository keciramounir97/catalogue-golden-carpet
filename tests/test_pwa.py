"""Run with: python tests/test_pwa.py (pip install playwright first)."""
from pathlib import Path
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
import threading,json
from playwright.sync_api import sync_playwright

ROOT=Path(__file__).resolve().parents[1]
class QuietHandler(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(QuietHandler,directory=str(ROOT.parent)))
threading.Thread(target=server.serve_forever,daemon=True).start()
from urllib.parse import quote
url=f'http://127.0.0.1:{server.server_port}/{quote(ROOT.name)}/'
info=json.loads(next(ROOT.glob('*-credentials.json')).read_text(encoding='utf8'))
try:
 with sync_playwright() as pw:
  browser=pw.chromium.launch()
  context=browser.new_context(viewport={'width':390,'height':844})
  page=context.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.goto(url);page.evaluate('navigator.serviceWorker.ready');page.wait_for_function('!!navigator.serviceWorker.controller')
  assert page.locator('.card').count()==30
  assert page.locator('html').get_attribute('lang')=='ar'
  assert page.locator('.install-app').is_visible()
  assert page.locator('.install-app svg').count()==1
  page.locator('.install-app').click();assert page.locator('#install-help').is_visible();page.locator('#install-help button').click()
  # Exercise the native prompt handler with a browser event double; real OS installation remains browser-controlled.
  page.evaluate("""()=>{window.promptCalls=0;const e=new Event('beforeinstallprompt',{cancelable:true});e.prompt=async()=>{window.promptCalls++};e.userChoice=Promise.resolve({outcome:'dismissed'});window.dispatchEvent(e)}""")
  page.locator('.install-app').click();assert page.evaluate('window.promptCalls')==1
  page.locator('.theme-toggle').click();theme=page.locator('html').get_attribute('data-theme');page.reload();assert page.locator('html').get_attribute('data-theme')==theme
  for width in [320,390,768,1440]:
   page.set_viewport_size({'width':width,'height':900});assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),width
   a=page.locator('.logo').bounding_box();b=page.locator('.install-app').bounding_box();assert abs((a['y']+a['height']/2)-(b['y']+b['height']/2))<5
  assert page.locator('footer').count()==0
  page.evaluate("""()=>{const badge=document.createElement('div');badge.id='hosting-badge-test';badge.textContent='Powered by Netlify';badge.style.cssText='position:fixed;bottom:16px;right:16px;width:180px;height:40px;z-index:9999;background:#132b32;color:white;border-radius:24px';document.body.append(badge)}""")
  for width in [320,390,768,1440]:
   page.set_viewport_size({'width':width,'height':844})
   page.evaluate('window.scrollTo(0,document.body.scrollHeight)')
   page.locator('.contact-menu-toggle').click()
   assert page.locator('.contact-menu-toggle').get_attribute('aria-expanded')=='true'
   assert page.locator('.contact-topbar').bounding_box()['y']==0
   dock=page.locator('.contact-dock').bounding_box();badge=page.locator('#hosting-badge-test').bounding_box()
   assert dock['y']+dock['height']+12<=badge['y'],(width,dock,badge)
   for link in page.locator('.contact-dock a').all():
    assert link.is_visible()
    assert link.evaluate('(a)=>{const r=a.getBoundingClientRect();return a.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))}')
   page.keyboard.press('Escape')
   assert page.locator('.contact-dock').is_hidden()
   assert page.locator('.contact-menu-toggle').get_attribute('aria-expanded')=='false'
  page.locator('.contact-menu-toggle').click()
  page.locator('#catalogue-search').click()
  assert page.locator('.contact-dock').is_hidden()
  page.locator('#hosting-badge-test').evaluate('(e)=>e.remove()')
  for link in page.locator('a[href^="tel:"]').all():assert link.get_attribute('href')==info['phone_url']
  for link in page.locator('a[href*="facebook.com"]').all():assert link.get_attribute('href')==info['facebook_url']
  for link in page.locator('a[href^="https://wa.me/"]').all():assert info['whatsapp_number'] in link.get_attribute('href')
  for card in page.locator('.card-prices').all():assert all(str(price) in card.inner_text() for price in [2500,3000,4200])
  session=context.new_cdp_session(page)
  manifest=session.send('Page.getAppManifest');assert not manifest['errors'],manifest
  install_errors=session.send('Page.getInstallabilityErrors')['installabilityErrors'];assert not install_errors,install_errors
  page.locator('[data-filter="green"]').click();assert 0<page.locator('.card').count()<30
  page.locator('#catalogue-search').fill('no-results-test');assert page.locator('#empty-state').is_visible();page.locator('#reset-search').click()
  # Offline cold navigation, including images that were never scrolled into view online.
  await_cache=page.evaluate('caches.keys()');assert len(await_cache)==1
  await_count=page.evaluate('(async()=>{const c=await caches.open((await caches.keys())[0]);return (await c.keys()).length})()');assert await_count>=40
  context.set_offline(True);page.close();page=context.new_page();page.on('pageerror',lambda e:errors.append(str(e)));page.goto(url+'?offline-test=1')
  assert page.locator('.card').count()==30
  page.locator('.card img').evaluate_all('(imgs)=>imgs.forEach(i=>i.loading="eager")')
  page.wait_for_function('Array.from(document.querySelectorAll(".card img")).every(i=>i.complete&&i.naturalWidth>0)')
  for card in page.locator('.card').all():
   card.click();page.locator('#photo').evaluate('(i)=>i.decode()');assert all(str(p) in page.locator('.material-list').inner_text() for p in [2500,3000,4200]);page.keyboard.press('Escape')
  page.locator('.theme-toggle').click();page.reload();assert page.locator('.card').count()==30
  page.evaluate("window.dispatchEvent(new Event('appinstalled'))");assert page.locator('.install-app').is_hidden()
  assert not errors,errors
  print(info['business_name']+': PASS - manifest/installability, install UI, responsive header, prices/contacts, themes, search, offline cold launch and all 30 full-size photos.')
  browser.close()
finally:server.shutdown()
