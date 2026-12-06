/* global document */ // the functions passed to page.evaluate run in the browser
// Takes the screenshots of the web UI for docs/images/screenshots/ and the dateo website.
// Every name and answer in them is made up.
//
//   npm run dev                                # the UI on port 3000, no backend: demo mode
//   npm install --no-save playwright-core
//   node scripts/screenshots.cjs docs/images/screenshots [shot]
//
// CHROME names the Chrome or Chromium binary (default /usr/bin/google-chrome), ANKETA_URL the UI
// (default http://localhost:3000/). The sizes are fixed: 1440 x 900 for the BSI catalog, 944 wide
// for the test catalog, 390 x 844 at twice the pixel density for the phone.
const { chromium } = require('playwright-core');
const OUT = process.argv[2] ?? 'docs/images/screenshots';
const ONLY = process.argv[3];
const BASE = process.env.ANKETA_URL ?? 'http://localhost:3000/';

async function open(b, { width, height, dpr = 1, catalog, hash = '', lang = 'de' }) {
  const ctx = await b.newContext({ viewport: { width, height }, deviceScaleFactor: dpr });
  const p = await ctx.newPage();
  await p.goto(`${BASE}?catalog=${catalog}${hash}`);
  await p.waitForSelector('.tree', { state: 'attached' });
  await p.evaluate(() => document.fonts.ready);
  if (lang === 'en') {
    await p.locator('.seg button[lang=en]').click();
  }
  await p.waitForTimeout(600);
  return { ctx, p };
}
const q = (p, id) => p.locator(`[id="${id}"]`);
async function scrollTo(p, id, offset = 16) {
  await p.evaluate(
    ([id, offset]) => {
      const main = document.getElementById('main');
      const el = document.getElementById(id);
      main.scrollTop += el.getBoundingClientRect().top - main.getBoundingClientRect().top - offset;
    },
    [id, offset]
  );
  await p.waitForTimeout(200);
}
async function fillText(p, id, value) {
  const input = q(p, id).locator('input[type=text], input:not([type]), textarea').first();
  await input.click();
  await input.fill(value);
  await input.blur();
}
async function personal(p, { email = 'alex.example@example.org' } = {}) {
  await fillText(p, 'test.personal.name.firstname', 'Alex');
  await fillText(p, 'test.personal.name.surname', 'Example');
  await fillText(p, 'test.personal.company', 'Example GmbH');
  await fillText(p, 'test.personal.email', email);
}
async function diverse(p) {
  await q(p, 'test.personal.gender.sex').getByText('Diverse', { exact: true }).click();
  await p.waitForTimeout(300);
  await fillText(p, 'test.personal.gender.gender_long', 'Non-binary');
  await fillText(p, 'test.personal.gender.pronoun', 'they/them');
}
async function save(p, name, opts = {}) {
  await p.mouse.move(700, 26);
  await p.evaluate(
    () => document.activeElement && document.activeElement.blur && document.activeElement.blur()
  );
  await p.waitForTimeout(150);
  await p.screenshot({ path: `${OUT}/${name}.png`, ...opts });
  console.log('shot', name);
}

const SHOTS = {
  // 1440 x 900: the BSI catalog
  async 'anketa-index'(b) {
    const { ctx, p } = await open(b, { width: 1440, height: 900, catalog: 'bsi2023' });
    await save(p, 'anketa-index');
    await ctx.close();
  },
  async 'anketa-index-levels'(b) {
    const { ctx, p } = await open(b, { width: 1440, height: 900, catalog: 'bsi2023' });
    const pick = async (name, value) =>
      p.locator(`input[name="${name}"][value="${value}"]`).check();
    await pick('bsi2023.index.prozesse.ORP.anforderungen.ORP_2', '0');
    await pick('bsi2023.index.prozesse.ORP.anforderungen.ORP_1', '2');
    await pick('bsi2023.index.prozesse.ORP.anforderungen.ORP_4', '3');
    await pick('bsi2023.index.prozesse.ISMS.anforderungen.ISMS_1', '2');
    await p.waitForTimeout(400);
    await scrollTo(p, 'bsi2023.index.prozesse.ISMS', 8);
    await save(p, 'anketa-index-levels');
    await ctx.close();
  },
  async 'anketa-module'(b) {
    const { ctx, p } = await open(b, { width: 1440, height: 900, catalog: 'bsi2023' });
    await p.locator('.tree-row a', { hasText: 'ORP.1 Organisation' }).click();
    await p.waitForTimeout(600);
    await save(p, 'anketa-module');
    await ctx.close();
  },
  async 'anketa-requirement'(b) {
    const { ctx, p } = await open(b, {
      width: 1440,
      height: 900,
      catalog: 'bsi2023',
      hash: '#bsi2023.ORP_1.3',
    });
    const a1 = 'bsi2023.ORP_1.3.basis.A1.assessment';
    await fillText(p, `${a1}.responsible`, 'Jana Beispiel');
    await q(p, `${a1}.compliance`).locator('label', { hasText: 'Verbesserungspotential' }).click();
    const editorBox = p.locator('.euiMarkdownEditor').first();
    await editorBox.getByRole('button', { name: /Editor/ }).click();
    const ta = editorBox.locator('textarea');
    await ta.fill(
      'Organigramm liegt vor, Stand März 2026.\n\n- Zuständigkeiten für IT-Betrieb und Haustechnik festlegen\n- Regelungen im Intranet veröffentlichen\n- Nächste Prüfung: Q2 2027'
    );
    await editorBox.getByRole('button', { name: /Vorschau|Preview/ }).click();
    await p.waitForTimeout(400);
    await scrollTo(p, 'bsi2023.ORP_1.3.basis.A1', 8);
    await save(p, 'anketa-requirement');
    await ctx.close();
  },

  // 944 wide: the test catalog in English
  async 'anketa-checks'(b) {
    const { ctx, p } = await open(b, { width: 944, height: 900, catalog: 'test', lang: 'en' });
    await personal(p, { email: 'alex.example.org' });
    await p.locator('h1').click();
    await p.waitForTimeout(300);
    await save(p, 'anketa-checks');
    await ctx.close();
  },
  async 'anketa-formula'(b) {
    const { ctx, p } = await open(b, { width: 944, height: 900, catalog: 'test', lang: 'en' });
    await personal(p);
    await diverse(p);
    await q(p, 'test.personal.country').locator('select').selectOption({ label: 'Germany' });
    const date = q(p, 'test.personal.birthday').locator('input');
    await date.click();
    await date.fill('05/14/1990');
    await date.press('Enter');
    await p.locator('h1').click();
    await p.waitForTimeout(500);
    await scrollTo(p, 'test.personal.gender.sex', 8);
    await save(p, 'anketa-formula');
    await ctx.close();
  },
  async 'anketa-likert'(b) {
    const { ctx, p } = await open(b, { width: 944, height: 496, catalog: 'test', lang: 'en' });
    const radios = p.locator('.likert tbody tr');
    await radios.nth(0).locator('input').nth(1).check();
    await radios.nth(1).locator('input').nth(0).check();
    await fillText(p, 'test.typed.uri', 'urn:isbn:9780131103627');
    await fillText(p, 'test.typed.webUrl', 'example dot com');
    await p.locator('h1').click();
    await p.waitForTimeout(300);
    await scrollTo(p, 'test.satisfaction', 8);
    await save(p, 'anketa-likert');
    await ctx.close();
  },

  // 390 x 844 at 2x: a phone
  async 'anketa-phone'(b) {
    const { ctx, p } = await open(b, {
      width: 390,
      height: 844,
      dpr: 2,
      catalog: 'test',
      lang: 'en',
    });
    await personal(p);
    await diverse(p);
    await p.locator('h1').click();
    await scrollTo(p, 'test.personal', 8);
    await save(p, 'anketa-phone');
    await ctx.close();
  },
  async 'anketa-phone-likert'(b) {
    const { ctx, p } = await open(b, {
      width: 390,
      height: 844,
      dpr: 2,
      catalog: 'test',
      lang: 'en',
    });
    const rows = p.locator('.likert tbody tr');
    await rows.nth(0).locator('label').nth(1).click();
    await rows.nth(1).locator('label').nth(0).click();
    await scrollTo(p, 'test.satisfaction', 8);
    await save(p, 'anketa-phone-likert');
    await ctx.close();
  },
  async 'anketa-phone-nav'(b) {
    const { ctx, p } = await open(b, { width: 390, height: 844, dpr: 2, catalog: 'bsi2023' });
    await p.locator('.nav-open').click();
    await p.waitForTimeout(500);
    await save(p, 'anketa-phone-nav');
    await ctx.close();
  },
};

(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROME ?? '/usr/bin/google-chrome',
  });
  let failed = false;
  for (const [name, fn] of Object.entries(SHOTS)) {
    if (ONLY && ONLY !== name) continue;
    try {
      await fn(b);
    } catch (e) {
      failed = true;
      console.error('FAILED', name, e.message.split('\n')[0]);
    }
  }
  await b.close();
  process.exitCode = failed ? 1 : 0;
})();
