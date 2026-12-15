// input.js — mouse and keyboard, translated into plain game actions.
// A quick press-and-release is a mark; holding still raises the lens,
// which game.js decides from the press timestamp this module reports.

export function attachInput(canvas, handlers) {
  function toCanvas(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * canvas.width,
      y: ((event.clientY - rect.top) / rect.height) * canvas.height,
    };
  }

  canvas.addEventListener('contextmenu', (event) => event.preventDefault());

  canvas.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    canvas.setPointerCapture(event.pointerId);
    const pos = toCanvas(event);
    handlers.onPress(pos.x, pos.y, performance.now());
  });

  canvas.addEventListener('pointermove', (event) => {
    const pos = toCanvas(event);
    handlers.onMove(pos.x, pos.y);
  });

  canvas.addEventListener('pointerup', (event) => {
    event.preventDefault();
    const pos = toCanvas(event);
    handlers.onRelease(pos.x, pos.y, performance.now());
  });

  canvas.addEventListener('pointerleave', () => handlers.onLeave());

  const KEY_ACTIONS = {
    ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down',
    a: 'left', d: 'right', w: 'up', s: 'down',
    Enter: 'mark', h: 'hint', H: 'hint',
    p: 'pause', P: 'pause', r: 'restart', R: 'restart',
    Escape: 'sets',
  };

  window.addEventListener('keydown', (event) => {
    if (event.code === 'Space') {
      event.preventDefault();
      if (!event.repeat) handlers.onLensKey(true);
      return;
    }
    const action = KEY_ACTIONS[event.key];
    if (action) {
      event.preventDefault();
      handlers.onKey(action, event.shiftKey ? 26 : 11);
    }
  });

  window.addEventListener('keyup', (event) => {
    if (event.code === 'Space') {
      event.preventDefault();
      handlers.onLensKey(false);
    }
  });
}
