import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ?? 'playwright');
const browser = await chromium.launch();
const viewport = { width: 1280, height: 720 };
const origin = process.env.FOGBELL_URL ?? 'http://127.0.0.1:8080';
const errors = [];

async function open(query) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 1 });
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  page.on('request', request => { assert.equal(new URL(request.url()).origin, origin); });
  await page.goto(`${origin}/${query}`);
  await page.waitForFunction(() => typeof window.render_game_to_text === 'function');
  return page;
}

const read = page => page.evaluate(() => JSON.parse(window.render_game_to_text()));
const advance = (page, ms = 1800) => page.evaluate(duration => window.advanceTime(duration), ms);

async function click(page, x, y, options) {
  await page.mouse.click(x, y, options);
  await advance(page);
  return read(page);
}

async function winRun() {
  const page = await open('?seed=1');
  await advance(page, 0);
  await click(page, 160, 511);
  assert.deepEqual((await read(page)).inventory, ['umbrella', 'letter']);
  assert.equal((await click(page, 405, 650)).flags.readLetter, true);
  await page.keyboard.press('Escape');
  assert.equal((await click(page, 434, 373)).flags.readNotice, true);
  assert.equal((await click(page, 971, 378)).flags.namedPell, true);
  await click(page, 302, 645);
  assert.ok((await click(page, 569, 482)).inventory.includes('sprat'));
  await click(page, 503, 645);
  assert.deepEqual((await click(page, 173, 321)).inventory, ['umbrella', 'letter', 'clapper']);
  await click(page, 503, 645);
  assert.equal((await click(page, 820, 219)).flags.bell, 'mended');
  const win = await click(page, 820, 219);
  assert.equal(win.won, true);
  assert.equal(win.actions, 7);
  await advance(page, 3500);
  const result = await read(page);
  assert.equal(result.screen, 'end');
  const replay = await click(page, 160, 511);
  assert.equal(replay.screen, 'play');
  assert.equal(replay.actions, 0);
  assert.equal(replay.won, false);
  await page.close();
  return JSON.stringify(result);
}

async function exerciseControls() {
  const page = await open('?seed=1');
  await advance(page, 0);
  await page.keyboard.press('Enter');
  await page.keyboard.down('Tab');
  assert.equal((await read(page)).reveal, true);
  await page.keyboard.up('Tab');
  assert.equal((await read(page)).reveal, false);
  await page.keyboard.press('m');
  assert.equal((await read(page)).mute, true);
  await page.keyboard.press('f');
  await page.waitForFunction(() => Boolean(document.fullscreenElement));
  await page.keyboard.press('f');
  await page.waitForFunction(() => !document.fullscreenElement);
  await page.keyboard.press('1');
  assert.equal((await read(page)).selected, 'umbrella');
  await page.mouse.move(568, 481);
  assert.equal((await read(page)).hover, 'Use umbrella on Eel pot');
  await page.keyboard.press('Escape');
  assert.equal((await read(page)).selected, null);
  await page.mouse.click(405, 650, { button: 'right' });
  assert.equal((await read(page)).dialogue.speaker, 'Wren');
  await page.mouse.click(170, 320);
  await advance(page, 550);
  assert.equal((await read(page)).dialogue.speaker, 'Pell');
  await click(page, 820, 219, { button: 'right' });
  await page.keyboard.press('Space');
  let state = await read(page);
  assert.match(state.dialogue.text, /socket for a clapper/);
  assert.equal(state.flags.triedEmptyBell, false);
  assert.equal((await click(page, 820, 219)).flags.triedEmptyBell, true);
  await click(page, 972, 379);
  state = await click(page, 972, 379);
  assert.match(state.dialogue.text, /empty bell/);
  assert.equal((await click(page, 690, 240)).flags.litLamp, 1);
  await page.keyboard.press('1');
  await page.mouse.dblclick(170, 320);
  assert.equal((await read(page)).player.x, 250);
  await advance(page);
  assert.equal((await read(page)).flags.pokedPell, 1);
  await page.mouse.click(970, 380);
  assert.equal((await read(page)).player.moving, true);
  await advance(page, 1370);
  await page.keyboard.press('Space');
  await page.keyboard.press('Space');
  assert.equal((await read(page)).flags.pokedPell, 2);
  assert.equal((await read(page)).flags.litLamp, 2);
  await page.keyboard.press('Space');
  assert.match((await read(page)).dialogue.text, /umbrella jab/);
  await page.keyboard.press('Space');
  await page.keyboard.press('Space');
  assert.match((await read(page)).dialogue.text, /trimmed my lamp/);
  await page.close();
}

async function captureShots() {
  const manifest = JSON.parse(readFileSync(new URL('../shots.json', import.meta.url), 'utf8'));
  const sizes = {};
  for (const { name, query } of manifest) {
    const page = await open(query);
    const state = await read(page);
    if (name === '1-play.jpg') {
      assert.deepEqual(state.inventory, ['umbrella', 'letter']);
      assert.match(state.dialogue.text, /No bell, no crossing/);
      assert.equal(state.hover, 'Talk to Corwick');
    }
    if (name === '2-start.jpg') assert.equal(state.screen, 'start');
    if (name === '3-mid.jpg') {
      assert.equal(state.flags.pellPaid, true);
      assert.match(state.dialogue.text, /my clapper/);
    }
    if (name === '4-end.jpg') assert.equal(state.screen, 'end');
    const path = fileURLToPath(new URL(`../screenshots/${name}`, import.meta.url));
    await page.screenshot({ path, type: 'jpeg', quality: 88 });
    sizes[name] = statSync(path).size;
    assert.ok(sizes[name] < 262144, `${name} exceeds 256 KiB`);
    await page.close();
  }
  return sizes;
}

try {
  const sizes = process.argv.includes('--shots') ? await captureShots() : null;
  const first = await winRun();
  const second = await winRun();
  assert.equal(first, second, 'the real-click runs returned different JSON');
  await exerciseControls();
  assert.deepEqual(errors, []);
  console.log(first);
  console.log('Two seven-action browser runs produced byte-identical JSON. Control checks passed.');
  if (sizes) console.log(JSON.stringify(sizes));
} finally {
  await browser.close();
}
