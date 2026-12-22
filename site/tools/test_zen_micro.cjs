'use strict';
const fs = require('node:fs'),
  path = require('node:path');
const { server } = require('./dashboard_test_support.cjs');
const profiles = [
  [360, 802],
  [360, 640],
  [390, 844],
  [412, 915],
];
// See docs/engineering/zen-micro-v2.md. This server never connects to a production reader.
const [, , dir, name, engine = 'chromium', lang = 'en', subset = ''] = process.argv;
if (
  !dir ||
  !name ||
  !['', '10', 'public', 'teacher'].includes(subset) ||
  !['en', 'ta'].includes(lang) ||
  !['chromium', 'webkit'].includes(engine)
)
  throw Error(
    'Usage: node site/tools/test_zen_micro.cjs STAGED_SITE OUTPUT_PREFIX ENGINE LANGUAGE [10|public|teacher]',
  );
const out = path.resolve(name + '-' + engine + '-' + lang);
fs.mkdirSync(out, { recursive: true });
const data = [],
  errors = [];
const wait = (p) =>
  p.evaluate(async () => {
    await document.fonts.ready;
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  });
async function run() {
  const app = await server(path.resolve(dir));
  const browser = await require('playwright')[engine].launch();
  try {
    const p = await browser.newPage({
      viewport: { width: 360, height: 802 },
      deviceScaleFactor: 1,
      isMobile: true,
      hasTouch: true,
      serviceWorkers: 'block',
      reducedMotion: 'reduce',
    });

    p.on('pageerror', (e) => errors.push(e.message));
    p.setDefaultTimeout(6000);
    let route, group;
    async function audit(kind, selector, index = 0) {
      const loc = p.locator(selector).nth(index);
      await loc.waitFor();
      await wait(p);
      for (const [width, height] of profiles) {
        await p.setViewportSize({ width, height });
        await wait(p);
        for (const focused of [false, true]) {
          if (focused) {
            const opener = loc.locator('.study-expand');
            if (!(await opener.count())) continue;
            await opener.evaluate((b) => b.click());
            await p.waitForSelector('dialog[open] .study-workspace');
            await wait(p);
          }
          const scope = focused ? p.locator('dialog[open] .study-workspace') : loc;
          await scope.waitFor();
          const rec = await scope.evaluate(async (el, kind) => {
            const q = (s) => [...el.querySelectorAll(s)],
              v = (n) => n && n.getBoundingClientRect().height > 0 && !n.closest('details:not([open])');
            const rect = (n) => n.getBoundingClientRect();
            // Measure the entire active span, including controls outside the plot.
            // Follow-up proofs, prose and recall forms have no bearing on this span.
            const essential = () => {
              if (kind === 'matrix-reference') return [el, ...q('.mx-live,.formula,.mx-pair,.mx-plane')];
              if (kind === 'proof')
                return [el, el.querySelector('.vp-live') || document.querySelector('.vp-check')];
              if (kind === 'athena') return q(':scope>label,.observation');
              if (kind === 'reference') return [el, ...q('.formula, .study-plot, .study-result, .study-actions')];
              if (kind === 'discovery') {
                if (el.querySelector('.zen-instrument'))
                  return q(
                    '.discovery-controls,.zen-question,.discovery-result>.discovery-plot,.discovery-buttons,.zen-polar-output,.discovery-controls>.zen-parameters,.discovery-result>.zen-answer,.zen-operations',
                  ).filter((n) => v(n) && !(n.matches('.discovery-plot') && el.querySelector('[name=order]')));
                const a = q('.discovery-result>.formula');
                return [
                  ...q('.discovery-controls,.discovery-buttons,.discovery-result details[open]'),
                  ...q('.discovery-result>.discovery-plot').slice(0, el.querySelector('[name=order]') ? 0 : 1),
                  ...a.slice(0, el.querySelector('[name=a]') ? 2 : undefined),
                ].filter(v);
              }
              if (kind === 'fusion') return q('.cx-presets,.cx-controls,.cx-svg,.lab-output,button').filter(v);
              if (kind === 'factors') return q('.study-actions,.study-product,button').filter(v);
              if (kind === 'concept') {
                if (
                  el.matches('.g9-investigation-activity,.g10ch2-visual:not(.g10ch3-lab)') &&
                  !el.querySelector('.g10ch2-discovery-bridge')
                )
                  return [el];
                const parts = q(
                  'input,select,button:not(.study-expand),svg:not(.ver-icon,.katex svg),.diagramguard-coordinate-key,.g10ch8-result,.g10ch8-outcomes,.g10ch3-op-row,.g10ch3-mat-grid,.g10ch3-plot,.g10ch3-card-grid,.g10ch3-factor-grid,.g10ch4-slider-row,.g10ch8-control,.g10ch4-metrics,.g10ch4-readout,.g10ch4-status,.g10ch3-math-box,.g10ch2-discovery-track,.g10ch2-discovery-note,.g10ch2-discovery-power,.g10ch2-discovery-math:first-of-type,.g9-investigation-feedback,.g9-investigation-output',
                ).filter(v);
                if (el.querySelector('.g10ch2-discovery-math'))
                  parts.push(el.querySelector('.g10ch2-discovery-math'));
                return parts.length ? parts : [el];
              }
              if (kind === 'custom')
                return q(
                  ':scope>.study-actions,:scope>.study-observation>svg,:scope>.study-observation>.study-equation,:scope>button,:scope>.study-observation>:first-child',
                ).filter(v);
              if (kind === 'model') {
                const a = q(
                  '.study-workspace-actions,.study-scene-visual,.infinity-scene-controls,.study-scene-metrics,.study-scene-presets,.infinity-spatial-views,.infinity-spatial-camera,.infinity-spatial-inputs,.zen-reading,.study-scene-reading>.formula,.study-scene-reading>.infinity-table:first-of-type',
                ).filter(v);
                if (!el.querySelector('.zen-reading') && el.matches('.study-spatial'))
                  a.push(...q('.infinity-spatial-values'));
                return a;
              }
              if (kind === 'legacy') return q('.lab-picker,.lab-output,.lab-cipher-strip').filter(v);
              return [el];
            };
            const h = visualViewport?.height || innerHeight,
              w = visualViewport?.width || innerWidth;
            const dialog = el.closest('dialog');
            const ancestors = dialog
              ? [dialog]
              : [document.scrollingElement, el.closest('.workspace'), el.closest('.lesson-container')].filter(
                  Boolean,
                );
            const cover = [
              ...document.querySelectorAll('header,footer,nav,.appbar,.page-controls,.class-dock'),
            ].filter((n) => !el.contains(n) && ['sticky', 'fixed'].includes(getComputedStyle(n).position) && v(n));
            const pad = document.createElement('span');
            pad.style.cssText =
              'position:fixed;visibility:hidden;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom)';
            document.body.append(pad);
            const safe = [
              parseFloat(getComputedStyle(pad).paddingTop),
              parseFloat(getComputedStyle(pad).paddingBottom),
            ];
            pad.remove();
            const upper = () =>
              dialog
                ? rect(dialog).top +
                  dialog.querySelector('header').offsetHeight +
                  parseFloat(getComputedStyle(dialog).paddingTop) +
                  1
                : Math.max(
                    safe[0],
                    ...cover.filter((n) => rect(n).top < 2).map((n) => rect(n).bottom),
                    ...ancestors
                      .slice(1)
                      .filter((n) => getComputedStyle(n).overflowY === 'auto')
                      .map((n) => rect(n).top),
                  );
            const lower = () =>
              dialog
                ? rect(dialog).bottom - 1
                : Math.min(h - safe[1], ...cover.filter((n) => rect(n).bottom >= h - 1).map((n) => rect(n).top));
            const top = upper(),
              bottom = lower();
            const sample = () => {
              const nodes = essential().filter(v);
              if (!nodes.length)
                throw Error(
                  [
                    el.isConnected,
                    el.parentElement?.outerHTML.slice(0, 150),
                    el.className,
                    el.offsetHeight,
                    kind,
                  ].join(' '),
                );
              const y = Math.min(...nodes.map((n) => rect(n).top)),
                end = Math.max(...nodes.map((n) => rect(n).bottom));
              return { y, end, span: end - y };
            };
            const controls = () =>
              q('input,select,button,[role=slider]').filter(
                (n) =>
                  v(n) &&
                  !n.disabled &&
                  !n.matches('.study-expand') &&
                  !n.closest('form,.sp2-recall,.discovery-recall') &&
                  (kind !== 'custom' || !n.closest('.study-factors')),
              );
            const settle = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
            const target = (n) => (n.matches('input[type=radio]') ? n.closest('label') || n : n);
            const offsets = () => ancestors.map((n) => n.scrollTop);
            const issues = new Set();
            // A native numeric menu can cover the whole graph on a phone.
            if (kind === 'discovery' && q('select').some((menu) =>
              menu.options.length && [...menu.options].every((option) => /^-?\d+$/.test(option.text.trim())),
            )) issues.add('Use inline controls for integer choices');
            const interaction = [];
            const hit = (n) => {
              const r = rect(target(n));
              const node = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
              return node && target(n).contains(node);
            };
            const assess = () => {
              const a = sample(),
                top = upper(),
                bottom = lower();
              if (a.y < top - 1 || a.end > bottom + 1) issues.add('height');
              if (document.documentElement.scrollWidth > w + 1) issues.add('page width');
              const fields = controls();
              for (const field of fields) {
                if (
                  field.matches('input,select') &&
                  !field.labels?.length &&
                  !field.getAttribute('aria-label') &&
                  !field.getAttribute('aria-labelledby')
                ) {
                  issues.add('unnamed ' + (field.name || field.type));
                }
                const r = rect(target(field));
                if (r.x < -1 || r.right > w + 1 || r.top < top - 1 || r.bottom > bottom + 1 || !hit(field))
                  issues.add('blocked ' + (field.name || field.textContent.trim() || field.type).slice(0, 24));
              }
              for (const node of essential().filter(v)) {
                if (rect(node).left < -1 || rect(node).right > w + 1) issues.add('width');
                if (
                  node.scrollWidth > node.clientWidth + 1 &&
                  node.clientWidth &&
                  node.tagName !== 'INPUT' &&
                  node.tagName !== 'SELECT'
                )
                  issues.add('overflow ' + node.classList[0]);
              }
              return a;
            };
            if (!dialog) el.scrollIntoView({ block: 'start', behavior: 'instant' });
            const scroll =
              dialog ||
              ancestors.findLast(
                (n) =>
                  n.scrollHeight > n.clientHeight && ['auto', 'scroll'].includes(getComputedStyle(n).overflowY),
              ) ||
              document.scrollingElement;
            // On short lessons the document may end inside the viewport. Centre
            // a smaller instrument to leave room for changes in its feedback.
            const room = bottom - top - sample().span;
            scroll.scrollTop += sample().y - top - (room < 180 ? 2 : Math.max(2, room * 0.45));
            // Keep headroom for feedback that shortens an otherwise bottom-aligned lesson.
            const maxScroll = scroll.scrollHeight - scroll.clientHeight;
            if (!dialog && maxScroll - scroll.scrollTop < 44 && bottom - sample().end > 88)
              scroll.scrollTop = Math.max(0, maxScroll - 44);
            await settle();
            const start = offsets(),
              a = assess();
            const picked = controls(),
              sizes = picked.map((x) => Math.round(rect(target(x)).height));
            const parts = essential()
              .filter(v)
              .map((n) => [
                n.getAttribute('class') || n.localName,
                ...['x', 'y', 'width', 'height'].map((k) => Math.round(rect(n)[k])),
              ]);
            const state = () =>
              el.innerText +
              '|' +
              q('svg:not(.katex svg),annotation')
                .map((n) => n.outerHTML)
                .join('');

            const label = el.innerText.slice(0, 55);
            const change = async (field, value) => {
              if (!field || !field.isConnected || field.disabled) return;
              const prior = state();
              const type = field.type;
              if (value == null) field.click();
              else {
                field.value = value;
                field.dispatchEvent(new Event('input', { bubbles: true }));
                if (type === 'select-one') field.dispatchEvent(new Event('change', { bubbles: true }));
              }
              await settle();
              if (kind === 'matrix' && !el.isConnected) el = document.querySelector('.mc-stage');
              const a = assess(),
                position = offsets();
              if (position.some((x, i) => Math.abs(x - start[i]) > 1)) issues.add('scroll');
              interaction.push({
                type,
                value,
                changed: state() !== prior,
                y: Math.round(a.y),
                end: Math.round(a.end),
                position,
              });
            };
            // Exercise the primary parameter, both endpoints and restoration. Domain suites check the remaining parameters.
            const input = picked.find(
              (n) =>
                n.matches('input[type=range],input[type=number],select') && !n.closest('.infinity-spatial-camera'),
            );
            if (input) {
              const opts = input.options,
                old = input.value;
              const endpoints = opts
                ? [opts[0].value, opts[opts.length - 1].value]
                : [input.min || '0', input.max || '1'];
              for (const x of [...endpoints, old]) await change(input, x);
            } else if (el.querySelector('[data-drag-handle]') && !picked.length) {
              for (const key of ['ArrowLeft', 'ArrowRight']) {
                const handle = el.querySelector('[data-drag-handle]');
                const prior = state();
                handle.focus({ preventScroll: true });
                handle.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
                await settle();
                const a = assess(),
                  position = offsets();
                if (position.some((x, i) => Math.abs(x - start[i]) > 1)) issues.add('scroll');
                interaction.push({
                  type: 'handle',
                  value: key,
                  changed: state() !== prior,
                  y: Math.round(a.y),
                  end: Math.round(a.end),
                  position,
                });
              }
            } else {
              const buttons = () =>
                controls().filter(
                  (n) =>
                    !n.matches('.study-workspace-actions *,[aria-expanded],.study-help') &&
                    !n.closest('.study-factors'),
                );
              const pairs = buttons();
              if (pairs.length) {
                const idx = pairs.findIndex((n) => n.matches('[aria-pressed=true],:checked,.is-active'));
                await change(pairs[idx === 1 ? 0 : Math.min(1, pairs.length - 1)]);
                await change(buttons()[Math.max(0, idx)] || buttons()[0]);
              }
            }
            const finish = offsets();
            if (!interaction.some((x) => x.changed)) issues.add('no response');

            return {
              h,
              w,
              safe,
              top,
              bottom,
              available: Math.floor(bottom - top),
              span: Math.ceil(a.span),
              y: Math.round(a.y),
              end: Math.round(a.end),
              start,
              inputs: picked.map((x) => x.type || x.tagName).join(' '),
              sizes,
              finish,
              interaction,
              issues: [...issues],
              parts,
              pageWidth: document.documentElement.scrollWidth,
              scene: el.dataset.scene,
              text: label,
            };
          }, kind);
          data.push({ route, group, kind, width, height, focused, ...rec });
          if (focused) {
            await p.keyboard.press('Escape');
            await loc.waitFor();
            await wait(p);
            continue;
          }
          if (
            width === 360 &&
            height === 802 &&
            /polar-form$|ch4&section=concepts&concept=0$|ch7&section=concepts&concept=5$|secant-to-tangent$|workshop\/5$/.test(
              route,
            )
          )
            await p.screenshot({
              path: path.join(
                out,
                route
                  .split('/')
                  .at(-1)
                  .replace(/[^a-z0-9-]/gi, '_') +
                  '-' +
                  kind +
                  '.png',
              ),
            });
        }
      }
      fs.writeFileSync(out + '/data.json', JSON.stringify(data));
      await p.setViewportSize({ width: 360, height: 802 });
    }
    if (!subset || subset === '10')
      for (let c = 1; c <= 8; c++) {
        group = '10';
        let u = 'index.html?class=10&chapter=g10-ch' + c + '&section=concepts';
        await p.goto(app.base + '/' + u + '&lang=' + lang);
        const items = p.locator('[data-index-view] .sp2-nav-button');
        await items.first().waitFor();
        const count = await items.count();
        for (let i = 0; i < count; i++) {
          route = u + '&concept=' + i;
          if (c === 2 && i === 1) continue; // HCF is a static derivation
          await items.nth(i).evaluate((n) => n.click());
          await p.locator('.study-legacy-scene').first().waitFor();
          if (await p.locator('.athena').count()) await audit('athena', '.athena');
          if (!(await p.locator('.athena').count()))
            await p
              .locator('.study-tabs button')
              .nth(1)
              .evaluate((b) => b.click());
          await audit(
            'concept',
            i === 14 && c === 2 ? '.g10ch2-special .g10ch2-discovery' : '.study-legacy-scene',
          );
        }
        console.log(c, data.length);
      }
    const base = app.base + '/g12-preview/';
    async function go(r) {
      route = r;
      await p.evaluate((r) => (location.hash = r), r);
      await p.waitForSelector('main[data-route="' + r + '"]');
    }
    if (!subset || subset === 'public') {
      group = '12';
      await p.goto(base + '?lang=' + lang + '#chapter-2');
      await p.waitForSelector('.study-paths');
      for (const topic of [
        'adjoint', 'inverse', 'orthogonal', 'coding', 'transformations', 'echelon', 'rank',
        'elementary', 'systems', 'inversion', 'cramer', 'gaussian', 'consistency', 'homogeneous',
      ]) {
        await go('library-1/formulas/' + topic);
        await p.locator('.mx-panel > summary').click();
        await p.waitForSelector('.mx-lab .mx-reset');
        await p.waitForSelector('.mx-lab .mx-live .katex');
        await audit('matrix-reference', '.mx-lab');
      }
      for (let lab of await p.evaluate(() => G12Release.discovery))
        for (let r of lab.routes) {
          await go(r);
          await p.locator('.glee-lab>summary').click();
          await p.waitForSelector('.discovery-result .glee-svg,.discovery-controls .glee-svg');
          await p.evaluate(() =>
            document.querySelectorAll('.discovery-controls>details').forEach((d) => (d.open = true)),
          );
          await audit('discovery', '.glee-lab');
        }
      for (const r of await p.evaluate(() => Object.keys(ReferenceStudy.routes))) {
        await go(r);
        await p.locator('details:has(> .reference-study) > summary').click();
        await audit('reference', '.reference-study');
      }
      await go('g12-ch6-ex6.1-q9');
      await p.locator('button[data-mode=detailed]').first().click();
      await audit('proof', '.vp-figure:has(input)');
    }
    if (!subset || subset === 'teacher') {
      group = 'teacher';
      await p.goto(base + 'teacher/?lang=' + lang + '#chapter-2');
      await p.waitForSelector('.study-paths');
      const topics = await p.evaluate(() => [...InfinityContent.legacyConcepts, ...InfinityContent.lessons]);
      for (const t of topics) {
        await go(t.route || 'concept/' + t.id);
        if (await p.locator('.fusion-powers').count()) await audit('fusion', '.fusion-powers');
        if (t.extraScene) {
          await p
            .locator('.infinity-spatial-details > summary')
            .first()
            .evaluate((s) => s.click());
          await audit('model', '.infinity-spatial-details .study-workspace');
        }
        if (!(await p.locator('.athena').count()))
          await p
            .locator('.study-tabs button')
            .nth(1)
            .evaluate((b) => b.click());
        await p.waitForSelector('.study-model>*', { state: 'attached' });
        if (t.chapter === 2 || t.chapter === 3) {
          if (t.id === 'complex-lab-2') await audit('factors', '.study-factors');
          await audit('custom', '.study-model');
        } else if (t.route) await audit('legacy', '.study-model .lab');
        else await audit('model', '.study-model .study-workspace');
      }
      for (let i = 0; i < 9; i++) {
        await go('workshop/' + i);
        await audit('matrix', '.mc-stage');
      }
    }
    if (errors.length) throw Error(errors.join('\n'));
    const counts = new Map([
      ['10', 99],
      ['public', 48],
      ['teacher', 72],
    ]);
    for (const [key, count] of counts) {
      if (subset && key !== subset) continue;
      const actual = data.filter((r) => r.group === (key === 'public' ? '12' : key) && !r.focused).length;
      if (actual !== count * profiles.length)
        throw Error(
          key + ' registrations changed. Check the inventory and update the expected count. Saw ' + actual,
        );
    }
    const failures = data.filter((r) => r.issues.length);
    console.log('completed', data.length, 'failed', failures.length);
    if (failures.length)
      throw Error(
        JSON.stringify(
          failures.slice(0, 8).map(({ route, scene, focused, width, height, issues }) => ({
            route,
            scene,
            focused,
            width,
            height,
            issues,
          })),
        ),
      );
  } finally {
    await browser.close();
    await app.close();
  }
}
run().catch((e) => {
  console.error(data.at(-1)?.route, e);
  process.exitCode = 1;
});
