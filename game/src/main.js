import { STEP, ACT_MS } from './game-config.js';
import { mulberry32 } from './seeded-rng.js';
import { applyAction, newGameState } from './puzzle-state.js';
import { clampToWalkBand, contains, hotspotAt, HOTSPOTS } from './scene-layout.js';
import { newWalker, updateWalker, walkTo } from './player-walker.js';
import { advanceDialogue, sayLines, updateDialogue, visibleLine } from './dialogue-queue.js';
import { ITEMS, selectSlot, slotAt } from './inventory.js';
import { bindInput } from './pointer-input.js';
import { drawCursor, drawHoverLabel, drawHotspotMarks, resolveHover } from './smart-cursor.js';
import { createFogBrushes, paintBackdrop, paintFog, paintSeaGlints } from './paint-backdrop.js';
import { drawCorwick, drawPell, drawWren } from './paint-characters.js';
import { drawBell, drawEelPot, drawFerry, drawForeground, drawLantern, drawNest, drawNotice } from './paint-props.js';
import { drawCaptionBar, drawInventoryStrip, drawPlayHeading, drawSpeechBubble, speechRect } from './paint-hud.js';
import { drawResultsScreen, drawTitleScreen, SCREEN_BUTTON } from './screens.js';
import { glow } from './paint-tools.js';
import { createHarborAudio } from './synth-audio.js';
import { installTestHooks } from './test-hooks.js';

function boot() {
  const canvas = document.querySelector('#stage');
  const status = document.querySelector('#status');
  const g = canvas.getContext('2d', { alpha: false });
  const params = new URLSearchParams(location.search);
  const seed = Number(params.get('seed') ?? 1) >>> 0;
  const backdrop = paintBackdrop(seed);
  const fogBrushes = createFogBrushes();
  const flicker = mulberry32(seed ^ 12)() * 30;
  const audio = createHarborAudio(seed);
  const pointer = { x: -1, y: -1 };
  const dialogue = { lines: [], elapsed: 0, complete: false };
  let state = newGameState(), player = newWalker();
  let screen = 'start', tick = 0, actions = 0, pending = null, flight = null;
  let bellTick = null, departure = null, gullTick = null;
  let mute = false, reveal = false, manual = false;

  function setScreen(next) {
    screen = next;
    status.textContent = next === 'start' ? 'Fogbell Landing. Press Enter to go down to the pier.' :
      next === 'end' ? 'The Moth casts off. Press Enter to return to the landing.' : 'Catch the last crossing before nightfall.';
  }

  function begin() {
    state = newGameState();
    player = newWalker();
    tick = 0;
    actions = 0;
    reveal = false;
    pending = flight = bellTick = departure = gullTick = null;
    sayLines(dialogue, []);
    setScreen('play');
  }

  function say(lines, complete = false) {
    sayLines(dialogue, lines, complete);
    if (lines.length) status.textContent = `${lines[0].speaker}. ${lines[0].text}`;
  }

  function act(target, item = null, verb = 'use') {
    const before = [...state.inv];
    const lines = applyAction(state, target, item, verb);
    actions++;
    const acquired = state.inv.find(id => !before.includes(id));
    if (acquired) {
      const [x, y] = HOTSPOTS[target].mark;
      flight = { id: acquired, tick, x, y: y + 39 };
    }
    if (target === 'pell' && verb === 'use' && (!item || item === 'sprat' || item === 'umbrella')) {
      audio.playGull();
      if (acquired) gullTick = tick;
    }
    if (target === 'bell' && !item && verb === 'use' && state.flags.bell === 'rung') {
      bellTick = tick;
      audio.playBell();
    }
    if (state.won) departure = tick;
    say(lines);
    return lines;
  }

  function stepSimulation() {
    tick++;
    if (updateWalker(player, STEP) && pending) pending.fireAt = tick + Math.round(ACT_MS / STEP);
    if (pending && pending.fireAt === tick) {
      const { target, item, verb } = pending;
      pending = null;
      act(target, item, verb);
    }
    if (bellTick !== null && [42, 84].includes(tick - bellTick)) audio.playBell();
    updateDialogue(dialogue, STEP);
    if (screen === 'play' && departure !== null && tick - departure >= 216) setScreen('end');
  }

  function render() {
    const { flags } = state;
    const line = visibleLine(dialogue);
    const activePlay = screen === 'play' && departure === null;
    const clearing = departure === null ? 0 : Math.min(1, Math.max(0, tick - departure - 46) / 165);
    const ringing = bellTick === null ? 0 : tick - bellTick + 1;
    const hover = activePlay ? resolveHover(state, pointer) : { verb: 'hand', label: '' };
    const buttonHovered = contains(SCREEN_BUTTON, pointer.x, pointer.y);
    g.drawImage(backdrop, 0, 0);
    paintSeaGlints(g, tick, seed);
    paintFog(g, fogBrushes, tick, clearing);
    drawFerry(g, clearing, tick);
    drawNest(g, flags.pellPaid);
    drawNotice(g);
    drawEelPot(g, flags);
    drawLantern(g, flags, tick, flicker);
    drawBell(g, flags, tick, ringing);
    const gullProgress = gullTick === null ? 0 : Math.min(1, (tick - gullTick) / 51);
    drawPell(g, 170 + 655 * gullProgress, 345 - 238 * gullProgress - 107 * Math.sin(gullProgress * Math.PI), tick, gullProgress > 0 && gullProgress < 1);
    if (clearing < .84) {
      const corwickX = 976 + clearing * 105;
      if (player.y < 509) drawWren(g, player, tick);
      drawCorwick(g, corwickX, 509 - clearing * 47, tick);
      if (player.y >= 509) drawWren(g, { ...player, x: player.x + clearing * 128, y: player.y - clearing * 65 }, tick);
    }
    drawForeground(g);
    g.fillStyle = glow(g, 759, 293, 830, 'transparent', '#141a30a9', 'transparent');
    g.fillRect(0, 0, 1280, 600);
    if (screen === 'start') drawTitleScreen(g, buttonHovered);
    if (screen === 'end') drawResultsScreen(g, state, actions, buttonHovered);
    if (screen === 'play') {
      drawPlayHeading(g);
      if (activePlay) drawHotspotMarks(g, hover, reveal);
      drawSpeechBubble(g, line, player, flags.pellPaid);
      drawCaptionBar(g, line);
      drawInventoryStrip(g, state, mute, flight, tick);
      if (activePlay) drawHoverLabel(g, pointer, hover, speechRect(line, player, flags.pellPaid));
    }
    drawCursor(g, pointer, hover, state.selected);
  }

  function choose(index, look) {
    const id = state.inv[index];
    if (!id) return;
    pending = null;
    if (look) say([{ speaker: 'Wren', text: ITEMS[id].look }]);
    else if (selectSlot(state, index) === 'letter') act('letter');
  }

  function moveToPlace(x, y, verb, snap) {
    const target = hotspotAt(x, y);
    if (snap && target && pending?.target !== target) return;
    say([]);
    const item = verb === 'use' ? (snap ? pending?.item : state.selected) : null;
    pending = target ? { target, item, verb, fireAt: null } : null;
    if (item && target) state.selected = null;
    walkTo(player, target ? HOTSPOTS[target].stand : clampToWalkBand(x, y), snap);
  }

  function command(input) {
    const { type, x, y, key } = input;
    if (type === 'move' || type === 'click' || type === 'look') Object.assign(pointer, { x, y });
    if (type === 'revealEnd') reveal = false;
    if (type === 'move' || type === 'revealEnd') { render(); return; }
    if (params.has('shot')) manual = false;
    audio.start();
    if (key === 'm') { mute = !mute; audio.setMuted(mute); }
    if (key === 'f') {
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      else document.documentElement.requestFullscreen().catch(() => {});
    }
    if (screen !== 'play') {
      if (key === 'Enter' || key === ' ' || (type === 'click' && contains(SCREEN_BUTTON, x, y))) begin();
    } else if (departure === null) {
      const bubble = speechRect(visibleLine(dialogue), player, state.flags.pellPaid);
      const inSpeech = dialogue.lines.length && ((bubble && contains(bubble, x, y)) || (y >= 566 && y < 600));
      if (key === 'Tab') reveal = true;
      if (key === 'Enter' || key === ' ' || (type === 'click' && inSpeech)) advanceDialogue(dialogue);
      else if (key === 'Escape') {
        if (state.selected) state.selected = null;
        else advanceDialogue(dialogue, true);
      } else if (Number(key) >= 1 && Number(key) <= 6) choose(Number(key) - 1, false);
      else if (type === 'click' || type === 'look') {
        if (y >= 600) { if (!input.snap) choose(slotAt(x, y), type === 'look'); }
        else moveToPlace(x, y, type === 'look' ? 'look' : 'use', input.snap);
      }
    } else if (key === 'Enter' || key === ' ') advanceDialogue(dialogue);
    render();
  }

  let previous, accumulator = 0;
  function frameLoop(stamp) {
    if (!manual && previous !== undefined) {
      accumulator += Math.min(100, stamp - previous);
      while (accumulator >= STEP) { stepSimulation(); accumulator -= STEP; }
      render();
    }
    previous = stamp;
    requestAnimationFrame(frameLoop);
  }

  function snapshot() {
    const line = visibleLine(dialogue);
    return {
      screen, player: { x: Math.round(player.x * 100) / 100, y: Math.round(player.y * 100) / 100, facing: player.facing, moving: player.moving },
      inventory: [...state.inv], selected: state.selected, flags: { ...state.flags },
      hover: screen === 'play' ? resolveHover(state, pointer).label : '',
      dialogue: line && { speaker: line.speaker, text: line.visible }, won: state.won, tick, actions, reveal, mute,
    };
  }

  installTestHooks({
    snapshot, begin, act, say,
    poseAt(id) { walkTo(player, HOTSPOTS[id].stand, true); },
    select(index) { choose(index, false); },
    hoverAt(x, y) { Object.assign(pointer, { x, y }); },
    advance(ms) {
      manual = true;
      const steps = Number.isFinite(ms) ? Math.max(0, Math.round(ms / STEP)) : 0;
      for (let i = 0; i < steps; i++) stepSimulation();
      render();
    },
  }, params.get('shot'));
  bindInput(canvas, command);
  render();
  requestAnimationFrame(frameLoop);
}

boot();
