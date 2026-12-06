export function mulberry32(seed) {
  let word = seed >>> 0;
  return () => {
    word = (word + 0x6d2b79f5) | 0;
    let mix = Math.imul(word ^ (word >>> 15), word | 1);
    mix ^= mix + Math.imul(mix ^ (mix >>> 7), mix | 61);
    return ((mix ^ (mix >>> 14)) >>> 0) / 4294967296;
  };
}
