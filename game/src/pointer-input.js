export function bindInput(canvas, onCommand) {
  const point = event => {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * canvas.width / rect.width,
      y: (event.clientY - rect.top) * canvas.height / rect.height,
    };
  };
  canvas.addEventListener('pointermove', event => onCommand({ type: 'move', ...point(event) }));
  canvas.addEventListener('pointerleave', () => onCommand({ type: 'move', x: -1, y: -1 }));
  canvas.addEventListener('click', event => onCommand({ type: 'click', snap: event.detail > 1, ...point(event) }));
  canvas.addEventListener('contextmenu', event => {
    event.preventDefault();
    onCommand({ type: 'look', ...point(event) });
  });
  const handled = ['Tab', 'Enter', ' ', 'Escape', '1', '2', '3', '4', '5', '6', 'm', 'f'];
  window.addEventListener('keydown', event => {
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    if (!handled.includes(key) || event.ctrlKey || event.metaKey || event.altKey) return;
    event.preventDefault();
    if (!event.repeat) onCommand({ type: 'key', key });
  });
  window.addEventListener('keyup', event => {
    if (event.key === 'Tab') onCommand({ type: 'revealEnd' });
  });
  window.addEventListener('blur', () => onCommand({ type: 'revealEnd' }));
}
