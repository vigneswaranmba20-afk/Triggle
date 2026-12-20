'use strict';
const assert = require('node:assert/strict');
const { server } = require('./dashboard_test_support.cjs');
const profiles = [
  [360, 802],
  [360, 640],
  [390, 844],
  [412, 915],
];
const [, , root, engine = 'chromium'] = process.argv;

async function check(p, lang, ops) {
  const lab = p.locator('.zen-instrument');
  const presets = lab.locator('.discovery-controls > .discovery-buttons button');
  const reveal = lab.locator('[aria-expanded]');
  const reset = lab.locator('.zen-actions button').last();
  const ranges = lab.locator('.discovery-controls input');
  const radius = ranges.first(),
    angle = ranges.last();
  assert.equal(
    await lab.getByRole('slider', { name: lang === 'ta' ? 'ஆரம் r' : 'Radius r', exact: true }).count(),
    1,
  );
  assert.equal(
    await lab.getByRole('slider', { name: lang === 'ta' ? 'கோணம் θ (°)' : 'Angle θ (°)', exact: true }).count(),
    1,
  );
  const read = () =>
    lab.evaluate(async (node) => {
      await document.fonts.ready;
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      const q = (s) => node.querySelector(s);
      const math = (s) => [...node.querySelectorAll(s + ' annotation')].map((n) => n.textContent);
      const svg = q('svg'),
        point = svg?.querySelector('circle:last-child'),
        ring = svg?.querySelector('circle[stroke-dasharray]');
      const arc = svg?.querySelector('path[d*=" A"]');
      const top = document.querySelector('body>header')?.getBoundingClientRect().bottom || 0;
      const parts = [
        ...node.querySelectorAll(
          '.zen-actions,.discovery-buttons,.zen-polar-output,.zen-question,.discovery-controls input,.discovery-result > details[open]:has([name=s]) input,.discovery-result > details[open] .zen-operations',
        ),
      ];
      const rects = parts.map((e) => e.getBoundingClientRect()).filter((r) => r.height);
      return {
        math: math('.zen-values'),
        operation: math('.discovery-result > details[open] .zen-operations'),
        svg: svg?.outerHTML,
        r: +q('[name=r]').value,
        t: +q('[name=theta]').value,
        xy: point && ['cx', 'cy'].map((k) => +point.getAttribute(k)),
        ring: ring && +ring.getAttribute('r'),
        arc: arc?.getAttribute('d'),
        scroll: scrollY,
        top,
        y: Math.min(...rects.map((r) => r.y)),
        end: Math.max(...rects.map((r) => r.bottom)),
        available: visualViewport.height,
        leaks: !!q('.zen-operations,.zen-values,svg,.discovery-result annotation,.discovery-result [aria-label]'),
        bad: !!node.querySelector('.katex-error') || document.documentElement.scrollWidth > innerWidth + 1,
      };
    });
  for (const [width, height] of profiles) {
    await p.setViewportSize({ width, height });
    await p.evaluate(() => document.fonts.ready);
    await lab.evaluate((node) =>
      window.scrollBy(
        0,
        node.getBoundingClientRect().top -
          document.querySelector('body>header').getBoundingClientRect().bottom -
          3,
      ),
    );
    const start = await read();
    const frame = async () => {
      const s = await read();
      assert(
        !s.bad && s.y >= s.top - 1 && s.end <= s.available + 1 && Math.abs(s.scroll - start.scroll) <= 1,
        JSON.stringify({ engine, width, height, lang, ops, ...s, svg: undefined }),
      );
      return s;
    };
    for (const [i, expected] of ['1+\\sqrt3i', '-1+\\sqrt3i', '2+2\\sqrt3i'].entries()) {
      await presets.nth(i).tap();
      const s = await frame();
      assert.equal(s.math[1], 'z=' + expected);
      assert.equal(s.math[0], 'z=' + [2, 2, 4][i] + '\\operatorname{cis}(' + [60, 120, 60][i] + '^\\circ)');
      assert.equal(s.ring, 16 * [2, 2, 4][i]);
      assert.equal(await presets.nth(i).getAttribute('aria-pressed'), 'true');
    }
    await radius.press('ArrowRight');
    await angle.press('ArrowLeft');
    const manual = await frame();
    assert.deepEqual([manual.r, manual.t], [4.1, 59]);
    assert(manual.math[1].includes('\\approx'));
    if (ops) await lab.locator('[name=s]').press('End');
    const saved = await frame();
    await reveal.press('Space');
    assert.equal((await frame()).leaks, false);
    await reveal.press('Space');
    const restored = await frame();
    for (const k of ['math', 'operation', 'svg', 'r', 't']) assert.deepEqual(restored[k], saved[k]);
    for (const t of [-180, -137, -90, -60, 0, 90, 179, 180]) {
      await angle.evaluate((n, t) => {
        n.value = t;
        n.dispatchEvent(new Event('input', { bubbles: true }));
      }, t);
      const s = await frame();
      assert(Math.abs(s.xy[0] - (120 + 16 * s.r * Math.cos((t * Math.PI) / 180))) < 1e-6);
      assert(Math.abs(s.xy[1] - (104 - 16 * s.r * Math.sin((t * Math.PI) / 180))) < 1e-6);
      assert.equal(!!s.arc, !!t);
      if (t) assert(s.arc.includes(' 0 0 ' + Number(t < 0) + ' '));
      assert.equal(s.math[4], '\\operatorname{Arg}(z)=' + (t === -180 ? 180 : t) + '^\\circ');
      assert(!s.math.join(' ').match(/(?:NaN|Infinity|=-0(?!\.))/));
    }
    await radius.press('End');
    assert.equal((await frame()).ring, 80);
    await radius.press('Home');
    const zero = await frame();
    assert(!zero.r && !zero.arc && !zero.ring && !zero.math.join('').includes('Arg'));
    assert.match(await lab.locator('.zen-values').innerText(), lang === 'en' ? /no argument/ : /வீச்சு இல்லை/);
    if (ops) {
      await lab.locator('[name=s]').press('Home');
      await frame();
      assert.match(
        await lab.locator('.zen-operations').innerText(),
        lang === 'en' ? /undefined/ : /வரையறுக்கப்படாது/,
      );
    }
    await reset.tap();
    const initial = await frame();
    assert.deepEqual([initial.r, initial.t], [2, 60]);
    assert.equal(initial.svg, start.svg);
    console.log('PASS', engine, lang, width, height, ops ? 'operations' : 'polar');
  }
}

(async () => {
  const app = await server(root);
  const browser = await require('playwright')[engine].launch();
  try {
    for (const lang of ['en', 'ta'])
      for (const ops of [false, true]) {
        const p = await browser.newPage({
          isMobile: true,
          hasTouch: true,
          reducedMotion: 'reduce',
          serviceWorkers: 'block',
          viewport: { width: 360, height: 802 },
        });
        await p.goto(
          app.base +
            '/g12-preview/?lang=' +
            lang +
            '#library-2/' +
            (ops ? 'formulas/polar-operations' : 'definitions/polar-form'),
        );
        await p.locator('.glee-lab>summary').tap();
        await p.locator('.zen-values').waitFor();
        await check(p, lang, ops);
        await p.close();
      }
  } finally {
    await browser.close();
    await app.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
