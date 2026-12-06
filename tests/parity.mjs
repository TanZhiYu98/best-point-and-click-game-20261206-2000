import assert from 'node:assert/strict';
import { applyAction, newGameState } from '../game/src/puzzle-state.js';
import { HOTSPOTS } from '../game/src/scene-layout.js';
import { ITEMS } from '../game/src/inventory.js';

const key = state => JSON.stringify(state);
const start = newGameState();
const visited = new Map([[key(start), { state: start, depth: 0, from: [] }]]);
const queue = [...visited.values()];
const endings = [];
const dialogue = new Set();
const farewells = new Set();

for (const node of queue) {
  if (node.state.won) { endings.push(node); continue; }
  const actions = [['letter']];
  for (const id of Object.keys(HOTSPOTS)) {
    actions.push([id], [id, null, 'look']);
    for (const item of node.state.inv) actions.push([id, item]);
  }
  for (const action of actions) {
    const state = structuredClone(node.state);
    const reply = applyAction(state, ...action);
    for (const line of reply.filter(line => line.speaker === 'Corwick')) {
      dialogue.add(state.won ? 'farewell' : line.text);
      if (state.won) farewells.add(line.text);
    }
    const id = key(state);
    if (!visited.has(id)) {
      const next = { state, depth: node.depth + 1, from: [] };
      visited.set(id, next);
      queue.push(next);
    }
    visited.get(id).from.push(node);
  }
}

const canWin = new Set(endings);
for (const node of canWin) for (const previous of node.from) canWin.add(previous);
const winDepth = Math.min(...endings.map(node => node.depth));
const deadEnds = visited.size - canWin.size;
assert.equal(visited.size, 1564);
assert.equal(winDepth, 6);
assert.equal(deadEnds, 0);
assert.equal(dialogue.size, 11);
assert.equal(farewells.size, 4);

const ids = Object.keys(HOTSPOTS);
const rects = Object.values(HOTSPOTS).map(spot => spot.rect);
const minSidePx = Math.min(...rects.flatMap(rect => rect.slice(2)));
assert.ok(minSidePx >= 60);
let overlaps = 0;
for (const [i, [x, y, w, h]] of rects.entries()) {
  for (const [u, v, a, b] of rects.slice(i + 1)) {
    if (x < u + a && x + w > u && y < v + b && y + h > v) overlaps++;
  }
}
assert.equal(overlaps, 0);
let answeredPairs = 0;
for (const item of Object.keys(ITEMS)) for (const id of ids) {
  const state = newGameState();
  if (!state.inv.includes(item)) state.inv.push(item);
  const reply = applyAction(state, id, item);
  assert.ok(reply.length && reply.every(line => line.text.trim()), `${item} on ${id}`);
  answeredPairs++;
}

console.log(JSON.stringify({ states: visited.size, winDepth, deadEnds, corwickLines: dialogue.size, farewellVariants: farewells.size, minSidePx, overlaps, answeredPairs }));
