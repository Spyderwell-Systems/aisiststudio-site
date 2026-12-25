// Static-site regression checks. A pass is not full WCAG certification.
const { chromium } = require(process.env.REVIEW_MODULES + '/playwright');
const axe = require.resolve(process.env.REVIEW_MODULES + '/axe-core/axe.min.js');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const origin = 'http://127.0.0.1:8765';
const routes = ['/'];
for (const file of ['index.html', 'mike.html', 'assets/vcards/mike.vcf']) {
  assert(fs.existsSync(file), 'Required file missing: ' + file);
}
const results = [];
async function check(name, fn) {
  try { await fn(); results.push({ name, result: 'PASS' }); }
  catch (e) { results.push({ name, result: 'FAIL', detail: String(e) }); }
}
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    await check('Contact redirect and local vCard', async () => {
      const page = await browser.newPage({javaScriptEnabled:false});
      try {
        const response = await page.request.get(origin + '/mike.html');
        assert(response.ok());
        const html = await response.text();
        const destination = 'https://aisiststudio.com/assets/vcards/mike.vcf';
        assert(html.includes('url=' + destination));
        assert(html.includes('href="' + destination + '"'));
        assert(html.includes('window.location.href = "' + destination + '"'));
        const card = await page.request.get(origin + '/assets/vcards/mike.vcf');
        assert(card.ok());
        const body = await card.text();
        assert(body.includes('BEGIN:VCARD') && body.includes('END:VCARD'));
      } finally { await page.close(); }
    });
    await check('Native inquiry validation and POST (intercepted; no live submission)', async () => {
      const page = await browser.newPage({javaScriptEnabled:false, viewport:{width:390,height:844}, reducedMotion:'reduce'});
      try {
        let captured = null;
        await page.route('**/*', r => {
          const u = new URL(r.request().url());
          return u.origin === origin || u.protocol === 'data:' ? r.continue() : r.abort();
        });
        await page.route(origin + '/thank-you/', async route => {
          if (route.request().method() === 'POST') {
            captured = new URLSearchParams(route.request().postData());
            await route.fulfill({status:200, contentType:'text/html',
              body: fs.readFileSync('thank-you/index.html','utf8')});
          } else await route.continue();
        });
        await page.goto(origin + '/#contact');
        const form = page.locator('form[name="studio-inquiry"]');
        assert.equal(await form.getAttribute('data-netlify'), 'true');
        assert.equal(await form.getAttribute('data-netlify-honeypot'), 'bot-field');
        await form.getByRole('button', {name:'Send inquiry'}).press('Enter');
        assert.equal(captured, null, 'Blank form submitted');
        await form.getByLabel('Your name').fill('Pilot Test');
        await form.getByLabel('Email address').fill('not-an-email');
        await form.getByLabel('Tell us about your project').fill('Local regression test only.');
        await form.getByRole('button', {name:'Send inquiry'}).press('Enter');
        assert.equal(captured, null, 'Invalid email submitted');
        await form.getByLabel('Email address').fill('pilot@example.com');
        await form.getByLabel('What do you need?').selectOption('website');
        await form.getByRole('button', {name:'Send inquiry'}).press('Enter');
        assert.equal(captured, null, 'Form submitted without consent');
        await form.getByRole('checkbox').check();
        await Promise.all([
          page.waitForURL('**/thank-you/'),
          form.getByRole('button', {name:'Send inquiry'}).press('Enter')
        ]);
        assert(captured, 'No native POST intercepted');
        assert.equal(captured.get('form-name'), 'studio-inquiry');
        assert.equal(captured.get('email'), 'pilot@example.com');
        assert.equal(captured.get('name'), 'Pilot Test');
        assert.equal(captured.get('service'), 'website');
        assert.equal(captured.get('message'), 'Local regression test only.');
        assert.equal(captured.get('bot-field'), '');
        assert.equal(captured.get('contact-consent'), 'yes');
        assert.equal(captured.get('consent-version'), 'inquiry-v1');
        assert(await page.getByRole('heading', {name:'Thank you.'}).isVisible());
        assert(await page.getByRole('link', {name:'Back to the Studio'}).isVisible());
      } finally { await page.close(); }
    });
    for (const route of routes) {
      for (const [width, height] of [[1440,900], [1024,768], [768,1024], [390,844], [390,500], [320,568], [844,390]]) {
        const page = await browser.newPage({ viewport: { width, height }, reducedMotion: 'reduce' });
        const errors = [];
        page.on('pageerror', e => errors.push(e.message));
        await page.route('**/*', r => {
          const u = new URL(r.request().url());
          return u.origin === origin || u.protocol === 'data:' ? r.continue() : r.abort();
        });
        const name = route.replace(/[^a-z0-9]/gi, '_') + '-' + width + 'x' + height;
        await check(name + ' load and layout', async () => {
          const response = await page.goto(origin + route);
          assert(response && response.ok(), 'Page did not load');
          assert.equal(await page.locator('h1').count(), 1, 'Expected one h1');
          assert(await page.title(), 'Missing title');
          assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'Horizontal overflow');
          assert.deepEqual(errors, [], 'Runtime errors');
        });
        await check(name + ' decorative hero prioritization', async () => {
          const hidden = width < 704 || (height <= 512 && width <= 1040);
          const hero = page.locator('.hero-image');
          assert.equal(await hero.isVisible(), !hidden, 'Decorative hero visibility mismatch');
          const background = await hero.evaluate(el => getComputedStyle(el).backgroundImage);
          if (hidden) assert.equal(background, 'none', 'Decorative hero image is still requested by CSS');
          else {
            assert(background.includes('hero.webp'), 'Desktop hero missing');
            assert((await page.request.get(origin + '/assets/aisiststudio/hero.webp')).ok());
          }
        });
        await check(name + ' accessibility scan', async () => {
          await page.addScriptTag({ path: axe });
          const report = await page.evaluate(() => axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}}));
          fs.writeFileSync('review-evidence/' + name + '-axe.json', JSON.stringify(report, null, 2));
          assert.equal(report.violations.length, 0, report.violations.map(v => v.id + ': ' + v.nodes.map(n => n.target.join(' ')).join(', ')).join('; '));
        });
        if (width === 1440) {
          await check(name + ' local links and assets', async () => {
            const links = await page.locator('a[href],img[src],link[rel="stylesheet"],script[src]').evaluateAll(els => els.map(e => e.getAttribute('href') || e.getAttribute('src')));
            for (const raw of links) {
              const url = new URL(raw, origin + route);
              if (url.origin !== origin) continue;
              const response = await page.request.get(url.href.split('#')[0]);
              assert(response.ok(), 'Broken link or asset: ' + raw);
              if (url.hash && url.hash !== '#') {
                const target = await browser.newPage();
                try {
                  await target.goto(url.href.split('#')[0]);
                  assert(await target.evaluate(id => !!document.getElementById(id), decodeURIComponent(url.hash.slice(1))), 'Missing anchor: ' + raw);
                } finally { await target.close(); }
              }
            }
          });
        }
        await check(name + ' Studio navigation and contact', async () => {
          for (const id of ['services', 'how']) {
            await page.locator('nav a[href="#' + id + '"]').click();
            assert.equal(new URL(page.url()).hash, '#' + id);
            assert(await page.locator('#' + id).isVisible());
          }
          assert(await page.locator('a[href^="mailto:"]').count() > 0);
        });
        await page.screenshot({ path: 'review-evidence/' + name + '.png', fullPage: true }).catch(e => results.push({name:name+' screenshot',result:'FAIL',detail:String(e)}));
        await page.close();
      }
      await check(route + ' no JavaScript core content', async () => {
        const page = await browser.newPage({javaScriptEnabled:false});
        try {
          const response = await page.goto(origin + route);
          assert(response && response.ok());
          assert(await page.locator('h1').isVisible());
          assert(await page.locator('nav a[href="#services"]').isVisible());
          for (const el of await page.locator('.fade-up').all()) {
            assert(await el.evaluate(node => getComputedStyle(node).opacity === '1'),
              'Core content hidden without JavaScript');
          }
        } finally { await page.close(); }
      });
    }
  } finally { await browser.close(); }
  fs.writeFileSync('review-evidence/results.json', JSON.stringify(results,null,2));
  console.log(JSON.stringify(results,null,2));
  if (results.some(r => r.result === 'FAIL')) process.exitCode = 1;
})().catch(e => { console.error(e); process.exitCode = 1; });
