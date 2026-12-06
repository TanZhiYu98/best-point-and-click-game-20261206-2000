import { WALK_SPEED } from './game-config.js';

export function newWalker() {
  return { x: 294, y: 550, facing: 1, moving: false, target: null };
}

export function walkTo(player, [x, y], snap = false) {
  if (Math.abs(x - player.x) > 1) player.facing = x < player.x ? -1 : 1;
  if (snap) { player.x = x; player.y = y; }
  player.target = [x, y];
  player.moving = !snap && (x !== player.x || y !== player.y);
}

export function updateWalker(player, dt) {
  if (!player.target) return false;
  const [x, y] = player.target;
  const dx = x - player.x, dy = y - player.y;
  const distance = Math.hypot(dx, dy);
  const stride = WALK_SPEED * dt / 1000;
  if (distance <= stride) {
    Object.assign(player, { x, y, moving: false, target: null });
    return true;
  }
  player.x += dx * stride / distance;
  player.y += dy * stride / distance;
  return false;
}
