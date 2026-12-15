// Input: mouse clicks on either panel, plus a full keyboard path — arrows
// move a mirrored crosshair, Enter/Space rings, H hints, P pauses, R restarts.

import { VIEW_W, VIEW_H, panelAt } from './render-panels.js';

export function attachInput(canvas, handlers) {
  function toView(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * VIEW_W,
      y: ((event.clientY - rect.top) / rect.height) * VIEW_H,
    };
  }

  canvas.addEventListener('pointerdown', (event) => {
    const point = toView(event);
    handlers.onPointer(point, panelAt(point.x, point.y));
  });

  canvas.addEventListener('pointermove', (event) => {
    const point = toView(event);
    if (handlers.onHover) handlers.onHover(point, panelAt(point.x, point.y));
  });

  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) event.preventDefault();
    handlers.onKey(key, event.shiftKey);
  });
}

export const KEY_HELP = 'Arrows + Enter ring · H hint · P pause · R restart · M mute';
