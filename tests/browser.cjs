// Optional. Run with Playwright installed and the local preview server running.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
(async () => {
  const base = process.env.ATLAS_URL || 'http://127.0.0.1:8000/';
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, headless: true });
  try {
    const page = await b.newPage({ viewport: { width: 1440, height: 900 } });
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.setDefaultTimeout(4500);
    const click = (selector) => page.locator(selector).first().click();
    const text = (selector) => page.locator(selector).first().innerText();
    const count = async (sel) => page.locator(sel).count();
    const matches = async (sel, re) => assert.match(await text(sel), re);
    const query = () => new URL(page.url()).searchParams;
    await page.goto(base);
    await matches('#stats', /S \+ A.*100 papers/);
    await matches('#detail .summary', /end-effector/);
    assert.equal(await count('[data-scope]'), 2);
    assert.equal(await count('[data-group]'), 10);
    assert.equal(await count('#one,#focus'), 0);
    await click('[data-scope=rua]');
    await matches('#stats', /87 papers/);
    assert.equal(await count('[data-cluster]'), 9);
    await click('[data-grade=all]');
    await matches('#stats', /917 papers/);
    await page.selectOption('#role', 'both');
    await matches('#stats', /97 papers/);
    await page.selectOption('#role', 'RDA');
    await matches('#stats', /264 papers/);
    await page.selectOption('#role', 'RUA');
    await matches('#stats', /527 papers/);
    await page.selectOption('#role', '');
    await click('[data-cluster=control]');
    await matches('#stats', /128 papers/);
    await click('#near');
    await click('#language');
    assert.equal(query().get('cluster'), 'control');
    assert.equal(query().get('mode'), 'near');
    assert.equal(query().get('lang'), 'zh');
    await matches('#detail .summary', /末端/);
    await matches('#stats', /128 项.*相似/);
    assert.doesNotMatch(await text('#groups'), /[一-龥]/);
    await page.reload();
    await matches('#stats', /128 项.*相似/);
    await click('#libNav');
    assert.equal(await count('#list>.row'), 128);
    await matches('#list .body small', /[一-龥]/);
    await page.selectOption('#sort', 'refs');
    await click('#language');
    assert.equal(query().get('sort'), 'refs');
    await matches('#list .body small', /[a-z]/);
    await click('#graphNav');
    await click('#reset');
    await click('#search');
    await page.fill('#search', 'CoGrow');
    await page.keyboard.press('Enter');
    assert(new URL(page.url()).hash === '#2612.18192');
    await matches('#detail h2', /CoGrow/);
    assert.equal(query().get('priority'), 'all');
    await click('#detail .save');
    await click('#starNav');
    assert.equal(await count('#list>.row'), 1);
    await click('#detail .save');
    await matches('#empty h2', /No saved/);
    await click('#compareNav');
    assert.equal(await count('.pair'), 32);
    await click('[data-grade=SA]');
    await page.reload();
    assert.equal(query().get('priority'), 'SA');
    await click('#language');
    await matches('.pair p', /[一-龥]/);
    await click('#aboutBtn');
    await matches('#aboutText', /分级/);
    await click('#closeAbout');
    await page.goto(base + '?view=loco#2107.04034');
    await matches('#pageTitle', /Locomotion/);
    assert.equal(await count('[data-track]'), 3);
    await matches('#stats', /78 papers/);
    await page.goto(base + '?lang=zh&view=rua&priority=all#2610.02459');
    await click('#detail .compareBox summary');
    await matches('#detail .comparison p', /ROS 2/);
    await click('#detail .comparison .paperLink');
    await matches('#detail h2', /PEAR/);
    await page.goBack();
    await matches('#detail h2', /OpenRUA/);
    await page.goto(base);
    await click('#plus');
    await page.waitForFunction(() => document.querySelector('#zoom').textContent === '135%');
    await click('#fit');
    await page.waitForFunction(() => document.querySelector('#zoom').textContent === '100%');
    await page.setViewportSize({ width: 390, height: 844 });
    await click('#filterBtn');
    await click('[data-scope=rua]');
    await click('#language');
    await click('#mini');
    await matches('#detail .summary', /末端/);
    await click('#closeDetail');
    await click('#searchBtn');
    await page.fill('#search', '2107.04034');
    await page.keyboard.press('Enter');
    await matches('#detail h2', /RMA/);
    for (const w of [320, 360, 390, 520, 540, 640, 780, 885, 990, 1101, 1280, 1600]) {
      await page.setViewportSize({ width: w, height: 820 });
      const broken = await page.evaluate(() =>
        ['header', 'nav', 'main', '.heading', '#sidebar', '#detail'].filter((sel) => {
          const el = document.querySelector(sel);
          return el.clientWidth > 0 && el.scrollWidth > el.clientWidth + 2;
        }),
      );
      assert.deepEqual(broken, [], w + 'px overflow in ' + broken);
    }
    assert.deepEqual(errors, []);
    console.log(
      'Map, priority, role, language, library, comparisons, bookmarks, links and 12 viewport sizes passed.',
    );
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
