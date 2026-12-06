export const HOTSPOTS = {
  pell: { rect: [110, 236, 130, 160], stand: [250, 540], mark: [167, 270], name: 'Pell', verb: 'Call to' },
  notice: { rect: [372, 292, 120, 140], stand: [432, 532], mark: [429, 294], name: 'Notice', verb: 'Read' },
  eelpot: { rect: [520, 446, 100, 76], stand: [570, 548], mark: [573, 444], name: 'Eel pot', verb: 'Check' },
  lantern: { rect: [652, 186, 72, 266], stand: [690, 548], mark: [684, 177], name: 'Lantern', verb: 'Trim' },
  bell: { rect: [752, 112, 136, 210], stand: [820, 540], mark: [816, 108], name: 'Fog bell', verb: 'Ring' },
  corwick: { rect: [920, 290, 96, 214], stand: [880, 556], mark: [984, 295], name: 'Corwick', verb: 'Talk to' },
  ferry: { rect: [1030, 318, 236, 150], stand: [1160, 548], mark: [1160, 327], name: 'The Moth', verb: 'Inspect' },
};

export function contains([left, top, width, height], x, y) {
  return x >= left && x < left + width && y >= top && y < top + height;
}

export function hotspotAt(x, y) {
  return Object.keys(HOTSPOTS).find(id => contains(HOTSPOTS[id].rect, x, y));
}

export function clampToWalkBand(x, y) {
  return [Math.max(90, Math.min(1200, x)), Math.max(500, Math.min(590, y))];
}
