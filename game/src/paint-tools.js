export function shape(g, fill, path, edge, width = 1) {
  g.beginPath();
  path(g);
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (edge) { g.strokeStyle = edge; g.lineWidth = width; g.stroke(); }
}

export function polygon(g, fill, points, edge, width) {
  shape(g, fill, p => {
    p.moveTo(...points[0]);
    for (const point of points.slice(1)) p.lineTo(...point);
    p.closePath();
  }, edge, width);
}

export function stroke(g, color, width, points) {
  shape(g, null, p => {
    p.moveTo(...points[0]);
    for (const point of points.slice(1)) p.lineTo(...point);
  }, color, width);
}

export function ellipse(g, x, y, rx, ry, fill, tilt = 0, edge) {
  shape(g, fill, p => p.ellipse(x, y, rx, ry, tilt, 0, Math.PI * 2), edge);
}

export function linear(g, x, y, u, v, stops) {
  const gradient = g.createLinearGradient(x, y, u, v);
  for (const [offset, color] of stops) gradient.addColorStop(offset, color);
  return gradient;
}

export function glow(g, x, y, r, inner, outer = 'transparent', middle) {
  const gradient = g.createRadialGradient(x, y, 0, x, y, r);
  gradient.addColorStop(0, inner);
  if (middle) gradient.addColorStop(.35, middle);
  gradient.addColorStop(1, outer);
  return gradient;
}

export function box(g, x, y, w, h, fill, edge, radius = 5) {
  shape(g, fill, p => p.roundRect(x, y, w, h, radius), edge);
}
