// input.js — mouse and keyboard, translated to the game's 1280×800 stage.
// Clicks report logical stage coordinates; keys report named actions so the
// game logic never touches raw events. Arrow keys drive a crosshair for
// players who would rather hunt from the keyboard.

export const STAGE_W = 1280;
export const STAGE_H = 800;

const KEY_ACTIONS = {
  ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down',
  Enter: 'mark', ' ': 'mark', f: 'mark', F: 'mark',
  h: 'hint', H: 'hint',
  p: 'pause', P: 'pause',
  r: 'restart', R: 'restart',
  m: 'mute', M: 'mute',
};

export function attachInput(canvas, handlers) {
  function toStage(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * (STAGE_W / rect.width),
      y: (event.clientY - rect.top) * (STAGE_H / rect.height),
    };
  }

  canvas.addEventListener('pointerdown', (event) => {
    canvas.focus();
    const point = toStage(event);
    handlers.onPointer(point.x, point.y);
  });

  canvas.addEventListener('pointermove', (event) => {
    const point = toStage(event);
    handlers.onHover(point.x, point.y);
  });

  window.addEventListener('keydown', (event) => {
    const action = KEY_ACTIONS[event.key];
    if (!action) return;
    if (action === 'mark' || action.startsWith('left') || action === 'up' ||
        action === 'down' || action === 'right') {
      event.preventDefault();
    }
    handlers.onKey(action, event.shiftKey);
  });
}
