// anketa mark ("Answer a") generator: writes the SVG masters in
// docs/images/brand/ (rules: docs/developer/brand.md).
//
// Needs two pinned packages, installed outside the repository:
//   npm install --no-save --prefix /tmp/brandtools opentype.js@1.3.4 @fontsource/ibm-plex-sans@5.1.0
//   (cd /tmp/brandtools && node /path/to/anketa/scripts/brand/logo.cjs /path/to/anketa/docs/images/brand)
// It reads IBM Plex Sans SemiBold and Medium (SIL OFL 1.1) from @fontsource and
// outlines the type; the masters contain no live text. scripts/brand/render.sh
// renders the PNG files from the masters.
//
// The mark: IBM Plex Sans SemiBold's lowercase a whose bowl is replaced by a
// free point, the answer given. The point is the dateo family trait (dateo,
// molekai, marathon, YakHack and tyr each draw it their own way); dateo's d
// holds its point inside a bowl, anketa's point IS the bowl and the whole a
// is brand blue, which keeps the two apart.
const fs = require('fs');
const path = require('path');
// Packages come from the working directory (see the install line above).
const opentype = require('module').createRequire(path.join(process.cwd(), 'index.js'))(
  'opentype.js'
);

const OUT = process.argv[2] || 'out';
fs.mkdirSync(OUT, { recursive: true });
const FONTS = path.join(process.cwd(), 'node_modules/@fontsource/ibm-plex-sans/files/');
const semibold = opentype.loadSync(FONTS + 'ibm-plex-sans-latin-600-normal.woff');
const medium = opentype.loadSync(FONTS + 'ibm-plex-sans-latin-500-normal.woff');

const r2 = (v) => Math.round(v * 100) / 100;

// ---------------------------------------------------------------- the a
// Font units, y up, from Plex SemiBold's a (advance 559): the arch from the
// terminal at x 57-133 over the shoulder (top 534, inner 432) into the stem,
// x 349-477, which ends in a tail to the right (x 529, 102 high). The bowl is
// dropped; the stem's left edge runs down into the tail as one curve, so there
// is no notch where the bowl used to join. The point (radius r, centre cx/cy)
// takes the bowl's place: it overshoots the baseline like a round letter and
// keeps `gap` free to the stem.
// The small cut (32 px and below) widens the stem to the left and opens the
// gap with a smaller point, so stem and point stay apart at 16 px.
const CUTS = {
  regular: { stemL: 349, r: 124, gap: 46, cy: 120 },
  small: { stemL: 329, r: 116, gap: 66, cy: 116 },
};
function loadA(cut) {
  const c = CUTS[cut];
  const s = c.stemL;
  const pts = [
    ['M', 529, 0],
    ['L', 452, 0],
    ['Q', s, 0, s, 104],
    ['L', s, 340],
    ['Q', s, 384, 326, 408],
    ['Q', 303, 432, 252, 432],
    ['Q', 207, 432, 179.5, 412.5],
    ['Q', 152, 393, 133, 366],
    ['L', 57, 434],
    ['Q', 86, 479, 134, 506.5],
    ['Q', 182, 534, 261, 534],
    ['Q', 367, 534, 422, 486],
    ['Q', 477, 438, 477, 348],
    ['L', 477, 102],
    ['L', 529, 102],
    ['Z'],
  ];
  const cx = s - c.gap - c.r;
  const dot = { cx, cy: c.cy, r: c.r };
  return { pts, dot, left: cx - c.r, right: 529, top: 534, bottom: c.cy - c.r, adv: 559 };
}
// Place the a: scale k, x of the font origin ox, baseline yb (y down).
function aPath(a, k, ox, yb) {
  const P = (x, y) => `${r2(ox + x * k)} ${r2(yb - y * k)}`;
  const d = a.pts
    .map((p) => {
      if (p[0] === 'Z') return 'Z';
      if (p[0] === 'Q') return `Q${P(p[1], p[2])} ${P(p[3], p[4])}`;
      return `${p[0]}${P(p[1], p[2])}`;
    })
    .join(' ');
  const cx = ox + a.dot.cx * k,
    cy = yb - a.dot.cy * k,
    r = a.dot.r * k;
  const dot = `M${r2(cx - r)} ${r2(cy)} A${r2(r)} ${r2(r)} 0 1 0 ${r2(cx + r)} ${r2(cy)} A${r2(r)} ${r2(r)} 0 1 0 ${r2(cx - r)} ${r2(cy)} Z`;
  return d + ' ' + dot;
}

function svg({ w, h, title, body }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-labelledby="title">\n  <title id="title">${title}</title>\n${body}\n</svg>\n`;
}
function textPath(font, text, x, y, size) {
  const p = font.getPath(text, x, y, size, { kerning: true });
  return {
    d: p.toPathData(2),
    box: p.getBoundingBox(),
    adv: font.getAdvanceWidth(text, size, { kerning: true }),
  };
}

// ---------------------------------------------------------------- colours
// dateo Design System tokens (light / dark)
const C = {
  brand: '#1f5fd1',
  fg: '#121823',
  fgMuted: '#465163',
  brandDark: '#5c95f2',
  fgDark: '#e8ecf2',
  fgMutedDark: '#b3bdcb',
  white: '#ffffff',
  black: '#121823',
  navBg: '#0f1724',
};
const variants = {
  light: { a: C.brand, text: C.fg, by: C.fgMuted },
  dark: { a: C.brandDark, text: C.fgDark, by: C.fgMutedDark },
  white: { a: C.white, text: C.white, by: 'rgba(255,255,255,0.75)' },
  black: { a: C.black, text: C.black, by: C.black },
};
const fillOf = (col) =>
  col.startsWith('rgba') ? 'fill="#ffffff" fill-opacity="0.75"' : `fill="${col}"`;

// ---------------------------------------------------------------- symbol
// 256 canvas; the a 200 units high (212 for the small cut), centred, 2 units
// above the optical centre.
function symbol(cut) {
  const a = loadA(cut);
  const H = a.top - a.bottom;
  const k = (cut === 'small' ? 212 : 200) / H;
  const w = (a.right - a.left) * k;
  const ox = (256 - w) / 2 - a.left * k;
  const yb = 128 + (H * k) / 2 + a.bottom * k - 2;
  return aPath(a, k, ox, yb);
}
for (const cut of ['regular', 'small']) {
  const d = symbol(cut);
  for (const [name, col] of Object.entries(variants)) {
    const file = `anketa-symbol${cut === 'small' ? '-small' : ''}-${name}.svg`;
    fs.writeFileSync(
      path.join(OUT, file),
      svg({ w: 256, h: 256, title: 'anketa', body: `  <path fill="${col.a}" d="${d}"/>` })
    );
  }
}
// App icon and favicon tile: the small cut in white on brand, 22 % corner radius.
{
  const d = symbol('small');
  const k = 0.7;
  const o = (256 - 256 * k) / 2;
  fs.writeFileSync(
    path.join(OUT, 'anketa-app-icon.svg'),
    svg({
      w: 256,
      h: 256,
      title: 'anketa',
      body: `  <rect width="256" height="256" rx="56" fill="${C.brand}"/>\n  <path fill="${C.white}" transform="translate(${o} ${o}) scale(${k})" d="${d}"/>`,
    })
  );
}

// ---------------------------------------------------------------- wordmark
// "anketa": the answer a replaces the first letter, "nketa" is Plex SemiBold.
// Font size so the x-height is 100 units (Plex SemiBold: 522 units).
const SIZE = (1000 * 100) / 522;
const k = SIZE / 1000;
const PAD = 8;
function wordmark(withBy) {
  const a = loadA('regular');
  const asc = 740 * k; // the k's ascender is the highest part
  const yb = PAD + asc;
  const ox = PAD - a.left * k;
  const aD = aPath(a, k, ox, yb);
  const kern = semibold.getKerningValue(semibold.charToGlyph('a'), semibold.charToGlyph('n')) * k;
  const x = ox + a.adv * k + kern;
  const rest = textPath(semibold, 'nketa', x, yb, SIZE);
  const rEdge = rest.box.x2; // ink edge of the last a
  let w = Math.ceil(rEdge + PAD);
  let h = Math.ceil(yb - a.bottom * k + PAD);
  let by = '';
  if (withBy) {
    // "by dateo", Plex Medium at 30 % of the wordmark's size, right-aligned
    // to the last a, its cap line half a stem below the baseline.
    const bsize = SIZE * 0.3;
    const t = textPath(medium, 'by dateo', 0, 0, bsize);
    const byY = yb + 128 * k * 0.5 + bsize * 0.72;
    by = textPath(medium, 'by dateo', rEdge - t.box.x2, byY, bsize).d;
    h = Math.ceil(byY + bsize * 0.24 + PAD);
  }
  return { a: aD, rest: rest.d, by, w, h };
}
for (const withBy of [false, true]) {
  const wm = wordmark(withBy);
  for (const [name, col] of Object.entries(variants)) {
    const file = `anketa-wordmark${withBy ? '-by-dateo' : ''}-${name}.svg`;
    let body = `  <g id="symbol"><path fill="${col.a}" d="${wm.a}"/></g>\n  <g id="wordmark"><path fill="${col.text}" d="${wm.rest}"/></g>`;
    if (withBy) body += `\n  <g id="endorsement"><path ${fillOf(col.by)} d="${wm.by}"/></g>`;
    fs.writeFileSync(
      path.join(OUT, file),
      svg({ w: wm.w, h: wm.h, title: withBy ? 'anketa by dateo' : 'anketa', body })
    );
  }
}

// ---------------------------------------------------------------- social preview
// 1280 x 640 for GitHub's social preview, on nav-bg: the endorsed wordmark in
// its dark colours and the pitch, all outlined. Keep 80 px clear at every edge
// (GitHub crops the sides on some cards).
{
  const wm = wordmark(true);
  const sc = 170 / wm.h;
  const x0 = 80,
    y0 = 110;
  const col = variants.dark;
  const lines = [
    [semibold, 'Questionnaires as data.', 52, C.fgDark],
    [semibold, 'Only what applies to you appears.', 52, C.fgDark],
    [medium, 'Catalogs in YAML with validation and formulas; the BSI', 26, C.fgMutedDark],
    [medium, 'IT-Grundschutz-Kompendium 2023 built in. Open source.', 26, C.fgMutedDark],
  ];
  let y = y0 + wm.h * sc;
  const text = lines
    .map(([font, str, size, fill], i) => {
      y += i === 0 ? 86 : i === 2 ? 60 : size * 1.3;
      return `  <path fill="${fill}" d="${textPath(font, str, x0, y, size).d}"/>`;
    })
    .join('\n');
  const body =
    `  <rect width="1280" height="640" fill="${C.navBg}"/>\n` +
    `  <g transform="translate(${r2(x0 - PAD * sc)} ${y0}) scale(${r2(sc)})">\n` +
    `    <path fill="${col.a}" d="${wm.a}"/>\n    <path fill="${col.text}" d="${wm.rest}"/>\n    <path fill="${col.by}" d="${wm.by}"/>\n  </g>\n` +
    text;
  fs.writeFileSync(
    path.join(OUT, 'anketa-social-preview.svg'),
    svg({ w: 1280, h: 640, title: 'anketa by dateo: questionnaires as data', body })
  );
}
console.log('written to', OUT);
