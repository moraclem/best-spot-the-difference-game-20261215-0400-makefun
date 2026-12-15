// Item painters: every little object in both panels is drawn here, one
// function per kind, from plain canvas shapes. An item is
// { k: kind, x, y, s: size, c: main colour, c2: accent, f: flip, v: variant }.

const INK = 'rgba(24,16,38,0.85)';

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2));
}
function circ(ctx, x, y, r) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); }
function tri(ctx, x1, y1, x2, y2, x3, y3) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3); ctx.closePath();
}
function fillStroke(ctx, colour, width = 2) {
  ctx.fillStyle = colour; ctx.fill();
  ctx.lineWidth = width; ctx.strokeStyle = INK; ctx.stroke();
}
function line(ctx, x1, y1, x2, y2, colour, width = 2.5) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  ctx.lineWidth = width; ctx.strokeStyle = colour; ctx.lineCap = 'round'; ctx.stroke();
}
function patternDots(ctx, it, n, colour) {
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + it.v;
    circ(ctx, Math.cos(a) * it.s * 0.32, Math.sin(a) * it.s * 0.32, it.s * 0.09);
    ctx.fillStyle = colour; ctx.fill();
  }
}

const paint = {
  lantern(ctx, it) {
    const s = it.s;
    // A soft halo so lanterns read as light sources, not just shapes.
    const halo = ctx.createRadialGradient(0, 0, 2, 0, 0, s * 1.5);
    halo.addColorStop(0, 'rgba(255,214,140,0.35)');
    halo.addColorStop(1, 'rgba(255,214,140,0)');
    ctx.fillStyle = halo;
    ctx.beginPath(); ctx.arc(0, 0, s * 1.5, 0, 7); ctx.fill();
    line(ctx, 0, -s * 0.85, 0, -s * 0.55, INK, 2);
    rr(ctx, -s * 0.42, -s * 0.55, s * 0.84, s * 1.05, s * 0.34); fillStroke(ctx, it.c);
    for (const dx of [-0.22, 0, 0.22]) line(ctx, dx * s, -s * 0.5, dx * s, s * 0.45, 'rgba(0,0,0,0.28)', 1.6);
    circ(ctx, 0, 0, s * 0.16); ctx.fillStyle = '#fff3c4'; ctx.fill();
    if (it.v % 2) { tri(ctx, -s * 0.3, s * 0.5, s * 0.3, s * 0.5, 0, s * 0.85); fillStroke(ctx, it.c2, 1.6); }
  },
  star(ctx, it) {
    const s = it.s; ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? s * 0.45 : s, a = -Math.PI / 2 + (i * Math.PI) / 5;
      ctx[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath(); fillStroke(ctx, it.c, 1.6);
  },
  moon(ctx, it) {
    circ(ctx, 0, 0, it.s); fillStroke(ctx, it.c);
    circ(ctx, it.s * 0.42, -it.s * 0.25, it.s * 0.82);
    ctx.fillStyle = it.c2; ctx.fill();
  },
  bird(ctx, it) {
    const s = it.s;
    ctx.beginPath(); ctx.ellipse(0, 0, s * 0.62, s * 0.42, -0.25, 0, Math.PI * 2); fillStroke(ctx, it.c);
    circ(ctx, s * 0.52, -s * 0.34, s * 0.3); fillStroke(ctx, it.c);
    tri(ctx, s * 0.78, -s * 0.34, s * 1.08, -s * 0.22, s * 0.76, -s * 0.14); fillStroke(ctx, '#ffb340', 1.4);
    circ(ctx, s * 0.58, -s * 0.4, s * 0.07); ctx.fillStyle = INK; ctx.fill();
    ctx.beginPath(); ctx.ellipse(-s * 0.08, -s * 0.05, s * 0.36, s * 0.2, -0.5, 0, Math.PI * 2); fillStroke(ctx, it.c2, 1.5);
    tri(ctx, -s * 0.55, 0, -s * 1.0, -s * 0.32, -s * 0.92, s * 0.28); fillStroke(ctx, it.c2, 1.5);
  },
  flag(ctx, it) {
    const s = it.s;
    line(ctx, -s * 0.5, -s * 0.9, -s * 0.5, s * 0.9, '#5b4632', 3);
    if (it.v % 3 === 0) { tri(ctx, -s * 0.5, -s * 0.9, s * 0.85, -s * 0.55, -s * 0.5, -s * 0.18); fillStroke(ctx, it.c); }
    else if (it.v % 3 === 1) { rr(ctx, -s * 0.5, -s * 0.9, s * 1.25, s * 0.72, 3); fillStroke(ctx, it.c); circ(ctx, s * 0.12, -s * 0.54, s * 0.2); ctx.fillStyle = it.c2; ctx.fill(); }
    else { rr(ctx, -s * 0.5, -s * 0.9, s * 1.25, s * 0.72, 3); fillStroke(ctx, it.c); rr(ctx, -s * 0.5, -s * 0.66, s * 1.25, s * 0.24, 2); ctx.fillStyle = it.c2; ctx.fill(); }
  },
  house(ctx, it) {
    const s = it.s;
    rr(ctx, -s * 0.62, -s * 0.1, s * 1.24, s * 1.0, 3); fillStroke(ctx, it.c);
    tri(ctx, -s * 0.78, -s * 0.08, s * 0.78, -s * 0.08, 0, -s * 0.85); fillStroke(ctx, it.c2);
    rr(ctx, -s * 0.16, s * 0.32, s * 0.32, s * 0.58, s * 0.14); fillStroke(ctx, '#6b4a2f', 1.6);
    for (const dx of [-0.42, 0.42]) {
      rr(ctx, dx * s - s * 0.13, s * 0.12, s * 0.26, s * 0.3, 2);
      fillStroke(ctx, it.v % 2 ? '#ffe9a3' : '#bfe6f2', 1.5);
    }
    if (it.v % 3 === 2) { rr(ctx, s * 0.34, -s * 0.78, s * 0.2, s * 0.42, 2); fillStroke(ctx, '#9a8f8a', 1.5); }
  },
  boat(ctx, it) {
    const s = it.s;
    ctx.beginPath();
    ctx.moveTo(-s * 0.95, s * 0.25); ctx.lineTo(s * 0.95, s * 0.25);
    ctx.lineTo(s * 0.62, s * 0.72); ctx.lineTo(-s * 0.62, s * 0.72); ctx.closePath();
    fillStroke(ctx, it.c);
    line(ctx, 0, s * 0.25, 0, -s * 0.95, '#5b4632', 3);
    tri(ctx, s * 0.06, -s * 0.92, s * 0.06, s * 0.18, s * 0.78, s * 0.18); fillStroke(ctx, it.c2, 1.8);
    tri(ctx, -s * 0.06, -s * 0.8, -s * 0.06, s * 0.18, -s * 0.6, s * 0.18); fillStroke(ctx, '#fff6e3', 1.8);
    if (it.v % 2) { circ(ctx, 0, s * 0.48, s * 0.13); fillStroke(ctx, '#ffe9a3', 1.4); }
  },
  crate(ctx, it) {
    const s = it.s;
    rr(ctx, -s * 0.6, -s * 0.6, s * 1.2, s * 1.2, 3); fillStroke(ctx, it.c);
    line(ctx, -s * 0.6, -s * 0.6, s * 0.6, s * 0.6, 'rgba(0,0,0,0.3)', 2.4);
    line(ctx, s * 0.6, -s * 0.6, -s * 0.6, s * 0.6, 'rgba(0,0,0,0.3)', 2.4);
    if (it.v % 2) { circ(ctx, 0, 0, s * 0.2); fillStroke(ctx, it.c2, 1.6); }
  },
  barrel(ctx, it) {
    const s = it.s;
    ctx.beginPath(); ctx.ellipse(0, 0, s * 0.52, s * 0.72, 0, 0, Math.PI * 2); fillStroke(ctx, it.c);
    for (const dy of [-0.38, 0, 0.38]) line(ctx, -s * 0.5, dy * s, s * 0.5, dy * s, it.c2, 3.4);
  },
  jar(ctx, it) {
    const s = it.s;
    ctx.beginPath(); ctx.ellipse(0, s * 0.12, s * 0.55, s * 0.66, 0, 0, Math.PI * 2); fillStroke(ctx, it.c);
    rr(ctx, -s * 0.3, -s * 0.72, s * 0.6, s * 0.24, 3); fillStroke(ctx, it.c2, 1.6);
    if (it.v % 3 === 0) patternDots(ctx, it, 5, 'rgba(255,255,255,0.75)');
    else if (it.v % 3 === 1) { rr(ctx, -s * 0.55, -s * 0.02, s * 1.1, s * 0.2, 3); ctx.fillStyle = it.c2; ctx.fill(); }
  },
  banner(ctx, it) {
    const s = it.s;
    line(ctx, -s * 0.8, -s * 0.7, s * 0.8, -s * 0.7, '#5b4632', 3);
    ctx.beginPath();
    ctx.moveTo(-s * 0.62, -s * 0.7); ctx.lineTo(s * 0.62, -s * 0.7);
    ctx.lineTo(s * 0.62, s * 0.55); ctx.lineTo(0, s * 0.28); ctx.lineTo(-s * 0.62, s * 0.55);
    ctx.closePath(); fillStroke(ctx, it.c);
    if (it.v % 2) { circ(ctx, 0, -s * 0.12, s * 0.26); fillStroke(ctx, it.c2, 1.6); }
    else { tri(ctx, 0, -s * 0.42, s * 0.3, s * 0.14, -s * 0.3, s * 0.14); fillStroke(ctx, it.c2, 1.6); }
  },
  stool(ctx, it) {
    const s = it.s;
    rr(ctx, -s * 0.65, -s * 0.42, s * 1.3, s * 0.3, s * 0.14); fillStroke(ctx, it.c);
    for (const dx of [-0.45, 0.45]) line(ctx, dx * s, -s * 0.12, dx * s * 1.25, s * 0.7, '#6b4a2f', 4);
    if (it.v % 2) { circ(ctx, 0, -s * 0.62, s * 0.24); fillStroke(ctx, it.c2, 1.6); }
  },
  plant(ctx, it) {
    const s = it.s;
    for (let i = 0; i < 6; i++) {
      const a = -Math.PI / 2 + (i - 2.5) * 0.42;
      ctx.beginPath();
      ctx.ellipse(Math.cos(a) * s * 0.42, Math.sin(a) * s * 0.42 - s * 0.1, s * 0.42, s * 0.16, a, 0, Math.PI * 2);
      fillStroke(ctx, i % 2 ? it.c : it.c2, 1.5);
    }
    tri(ctx, -s * 0.42, s * 0.28, s * 0.42, s * 0.28, s * 0.3, s * 0.85); fillStroke(ctx, '#c96f4a');
    rr(ctx, -s * 0.48, s * 0.16, s * 0.96, s * 0.2, 3); fillStroke(ctx, '#a85438', 1.6);
    if (it.v % 3 === 0) { circ(ctx, 0, -s * 0.55, s * 0.17); fillStroke(ctx, '#ff8fab', 1.5); }
  },
  flower(ctx, it) {
    const s = it.s;
    line(ctx, 0, s * 0.9, 0, s * 0.1, '#3e7d4e', 3.4);
    ctx.beginPath(); ctx.ellipse(s * 0.3, s * 0.5, s * 0.34, s * 0.15, -0.6, 0, Math.PI * 2); fillStroke(ctx, '#57a05e', 1.4);
    for (let i = 0; i < (it.v % 2 ? 6 : 5); i++) {
      const a = (i / (it.v % 2 ? 6 : 5)) * Math.PI * 2;
      circ(ctx, Math.cos(a) * s * 0.36, -s * 0.28 + Math.sin(a) * s * 0.36, s * 0.3);
      fillStroke(ctx, it.c, 1.5);
    }
    circ(ctx, 0, -s * 0.28, s * 0.24); fillStroke(ctx, it.c2, 1.5);
  },
  butterfly(ctx, it) {
    const s = it.s;
    for (const side of [-1, 1]) {
      ctx.beginPath(); ctx.ellipse(side * s * 0.45, -s * 0.22, s * 0.48, s * 0.3, side * -0.55, 0, Math.PI * 2); fillStroke(ctx, it.c, 1.6);
      ctx.beginPath(); ctx.ellipse(side * s * 0.4, s * 0.3, s * 0.38, s * 0.24, side * 0.5, 0, Math.PI * 2); fillStroke(ctx, it.c2, 1.6);
      if (it.v % 2) { circ(ctx, side * s * 0.5, -s * 0.26, s * 0.12); ctx.fillStyle = '#fff'; ctx.fill(); }
    }
    ctx.beginPath(); ctx.ellipse(0, 0, s * 0.13, s * 0.55, 0, 0, Math.PI * 2); fillStroke(ctx, '#3a2b4d', 1.4);
  },
  mushroom(ctx, it) {
    const s = it.s;
    rr(ctx, -s * 0.26, -s * 0.05, s * 0.52, s * 0.75, s * 0.2); fillStroke(ctx, '#f3e5cf');
    ctx.beginPath(); ctx.arc(0, s * 0.05, s * 0.78, Math.PI, 0); ctx.closePath(); fillStroke(ctx, it.c);
    if (it.v % 2) patternDots(ctx, { ...it, s: s * 0.8 }, 4, 'rgba(255,255,255,0.85)');
  },
  book(ctx, it) {
    const s = it.s;
    rr(ctx, -s * 0.42, -s * 0.78, s * 0.84, s * 1.56, 3); fillStroke(ctx, it.c);
    rr(ctx, -s * 0.42, -s * 0.5, s * 0.84, s * 0.18, 2); ctx.fillStyle = it.c2; ctx.fill();
    rr(ctx, -s * 0.42, s * 0.34, s * 0.84, s * 0.18, 2); ctx.fillStyle = it.c2; ctx.fill();
    if (it.v % 3 === 0) { circ(ctx, 0, -s * 0.08, s * 0.18); fillStroke(ctx, '#ffe9a3', 1.3); }
    else if (it.v % 3 === 1) line(ctx, 0, -s * 0.78, 0, s * 0.78, 'rgba(0,0,0,0.25)', 2);
  },
  clock(ctx, it) {
    const s = it.s;
    circ(ctx, 0, 0, s * 0.8); fillStroke(ctx, it.c, 3);
    circ(ctx, 0, 0, s * 0.64); fillStroke(ctx, '#fff8e7', 1.6);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      circ(ctx, Math.cos(a) * s * 0.52, Math.sin(a) * s * 0.52, s * 0.045);
      ctx.fillStyle = INK; ctx.fill();
    }
    const ha = it.v * 1.7, ma = it.v * 4.1;
    line(ctx, 0, 0, Math.cos(ha) * s * 0.36, Math.sin(ha) * s * 0.36, INK, 3.4);
    line(ctx, 0, 0, Math.cos(ma) * s * 0.52, Math.sin(ma) * s * 0.52, it.c2, 2.6);
  },
  globe(ctx, it) {
    const s = it.s;
    circ(ctx, 0, -s * 0.18, s * 0.68); fillStroke(ctx, it.c);
    ctx.beginPath(); ctx.ellipse(-s * 0.22, -s * 0.34, s * 0.3, s * 0.2, 0.5, 0, Math.PI * 2); fillStroke(ctx, it.c2, 1.4);
    ctx.beginPath(); ctx.ellipse(s * 0.28, s * 0.02, s * 0.26, s * 0.34, -0.4, 0, Math.PI * 2); fillStroke(ctx, it.c2, 1.4);
    line(ctx, 0, s * 0.5, 0, s * 0.78, '#6b4a2f', 4);
    rr(ctx, -s * 0.45, s * 0.76, s * 0.9, s * 0.16, 3); fillStroke(ctx, '#6b4a2f', 1.5);
  },
  candle(ctx, it) {
    const s = it.s;
    rr(ctx, -s * 0.3, -s * 0.25, s * 0.6, s * 1.05, 4); fillStroke(ctx, it.c);
    ctx.beginPath(); ctx.ellipse(0, -s * 0.55, s * 0.2, s * 0.36, 0.15, 0, Math.PI * 2); fillStroke(ctx, '#ffb340', 1.5);
    circ(ctx, 0, -s * 0.48, s * 0.1); ctx.fillStyle = '#fff3c4'; ctx.fill();
    rr(ctx, -s * 0.5, s * 0.78, s * 1.0, s * 0.16, 3); fillStroke(ctx, it.c2, 1.5);
  },
  pine(ctx, it) {
    const s = it.s;
    rr(ctx, -s * 0.11, s * 0.45, s * 0.22, s * 0.5, 2); fillStroke(ctx, '#6b4a2f', 1.5);
    for (let i = 0; i < 3; i++) {
      const w = s * (0.85 - i * 0.22), y = s * (0.55 - i * 0.48);
      tri(ctx, -w, y, w, y, 0, y - s * 0.72); fillStroke(ctx, i % 2 ? it.c2 : it.c, 1.7);
    }
    if (it.v % 2) { circ(ctx, 0, -s * 1.02, s * 0.13); fillStroke(ctx, '#ffd166', 1.3); }
  },
  cabin(ctx, it) {
    const s = it.s;
    rr(ctx, -s * 0.72, -s * 0.05, s * 1.44, s * 0.95, 3); fillStroke(ctx, it.c);
    for (const dy of [0.18, 0.42, 0.66]) line(ctx, -s * 0.72, dy * s, s * 0.72, dy * s, 'rgba(0,0,0,0.22)', 2.2);
    tri(ctx, -s * 0.88, -s * 0.02, s * 0.88, -s * 0.02, 0, -s * 0.8); fillStroke(ctx, it.c2);
    tri(ctx, -s * 0.88, -s * 0.02, s * 0.88, -s * 0.02, 0, -s * 0.8);
    ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.stroke();
    rr(ctx, -s * 0.15, s * 0.3, s * 0.3, s * 0.6, 3); fillStroke(ctx, '#54382a', 1.6);
    rr(ctx, s * 0.34, s * 0.18, s * 0.3, s * 0.32, 2); fillStroke(ctx, it.v % 2 ? '#ffe9a3' : '#bfe6f2', 1.5);
  },
  snowman(ctx, it) {
    const s = it.s;
    circ(ctx, 0, s * 0.45, s * 0.55); fillStroke(ctx, '#ffffff');
    circ(ctx, 0, -s * 0.32, s * 0.4); fillStroke(ctx, '#ffffff');
    tri(ctx, 0, -s * 0.32, s * 0.55, -s * 0.22, 0, -s * 0.16); fillStroke(ctx, '#ff8c42', 1.4);
    for (const dx of [-0.14, 0.14]) { circ(ctx, dx * s, -s * 0.44, s * 0.055); ctx.fillStyle = INK; ctx.fill(); }
    rr(ctx, -s * 0.34, -s * 0.78, s * 0.68, s * 0.16, 3); fillStroke(ctx, it.c, 1.5);
    rr(ctx, -s * 0.24, -s * 1.08, s * 0.48, s * 0.34, 3); fillStroke(ctx, it.c, 1.5);
    rr(ctx, -s * 0.36, s * 0.02, s * 0.72, s * 0.18, s * 0.09); fillStroke(ctx, it.c2, 1.5);
    line(ctx, -s * 0.4, s * 0.2, -s * 0.95, -s * 0.25, '#6b4a2f', 3.4);
    line(ctx, s * 0.4, s * 0.2, s * 0.95, -s * 0.1, '#6b4a2f', 3.4);
  },
  lamp(ctx, it) {
    const s = it.s;
    line(ctx, 0, -s * 0.35, 0, s * 0.95, '#33415c', 4.5);
    circ(ctx, 0, -s * 0.55, s * 0.42); fillStroke(ctx, it.c, 2.4);
    circ(ctx, 0, -s * 0.55, s * 0.2); ctx.fillStyle = '#fff3c4'; ctx.fill();
    tri(ctx, -s * 0.5, -s * 0.82, s * 0.5, -s * 0.82, 0, -s * 1.15); fillStroke(ctx, it.c2, 1.6);
  },
  fish(ctx, it) {
    const s = it.s;
    ctx.beginPath(); ctx.ellipse(0, 0, s * 0.72, s * 0.42, 0, 0, Math.PI * 2); fillStroke(ctx, it.c);
    tri(ctx, -s * 0.62, 0, -s * 1.05, -s * 0.45, -s * 1.05, s * 0.45); fillStroke(ctx, it.c2, 1.7);
    circ(ctx, s * 0.42, -s * 0.1, s * 0.09); ctx.fillStyle = INK; ctx.fill();
    if (it.v % 3 === 0) for (const dx of [-0.25, 0.05]) { ctx.beginPath(); ctx.ellipse(dx * s, 0, s * 0.11, s * 0.4, 0, 0, Math.PI * 2); ctx.fillStyle = it.c2; ctx.fill(); }
    else if (it.v % 3 === 1) patternDots(ctx, it, 4, 'rgba(255,255,255,0.7)');
    tri(ctx, -s * 0.1, -s * 0.36, s * 0.28, -s * 0.36, s * 0.05, -s * 0.68); fillStroke(ctx, it.c2, 1.4);
  },
  coral(ctx, it) {
    const s = it.s;
    ctx.lineCap = 'round';
    for (const [dx, h, lean] of [[-0.45, 0.75, -0.4], [-0.15, 1.05, -0.1], [0.18, 0.9, 0.25], [0.48, 0.6, 0.5]]) {
      line(ctx, dx * s, s * 0.8, (dx + lean * 0.4) * s, s * (0.8 - h), it.c, s * 0.22);
      circ(ctx, (dx + lean * 0.4) * s, s * (0.8 - h), s * 0.14); fillStroke(ctx, it.c2, 1.3);
    }
    if (it.v % 2) { circ(ctx, 0, s * 0.72, s * 0.2); fillStroke(ctx, it.c2, 1.4); }
  },
  shell(ctx, it) {
    const s = it.s;
    ctx.beginPath(); ctx.arc(0, s * 0.25, s * 0.68, Math.PI, 0); ctx.closePath(); fillStroke(ctx, it.c);
    for (let i = -2; i <= 2; i++) line(ctx, 0, s * 0.25, i * s * 0.3, -s * 0.38, 'rgba(0,0,0,0.25)', 1.8);
    rr(ctx, -s * 0.5, s * 0.22, s * 1.0, s * 0.2, s * 0.1); fillStroke(ctx, it.c2, 1.5);
  },
  bubble(ctx, it) {
    circ(ctx, 0, 0, it.s * 0.55);
    ctx.fillStyle = 'rgba(200,240,255,0.35)'; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(230,250,255,0.9)'; ctx.stroke();
    circ(ctx, -it.s * 0.18, -it.s * 0.2, it.s * 0.13);
    ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.fill();
  },
  gem(ctx, it) {
    const s = it.s;
    ctx.beginPath();
    ctx.moveTo(-s * 0.6, -s * 0.35); ctx.lineTo(s * 0.6, -s * 0.35);
    ctx.lineTo(s * 0.35, -s * 0.7); ctx.lineTo(-s * 0.35, -s * 0.7); ctx.closePath();
    fillStroke(ctx, it.c2, 1.7);
    tri(ctx, -s * 0.6, -s * 0.35, s * 0.6, -s * 0.35, 0, s * 0.8); fillStroke(ctx, it.c, 1.7);
    line(ctx, 0, -s * 0.35, 0, s * 0.8, 'rgba(255,255,255,0.55)', 1.8);
  },
  balloon(ctx, it) {
    const s = it.s;
    ctx.beginPath(); ctx.ellipse(0, -s * 0.3, s * 0.55, s * 0.68, 0, 0, Math.PI * 2); fillStroke(ctx, it.c);
    if (it.v % 2) { ctx.beginPath(); ctx.ellipse(0, -s * 0.3, s * 0.2, s * 0.68, 0, 0, Math.PI * 2); ctx.fillStyle = it.c2; ctx.fill(); }
    tri(ctx, -s * 0.12, s * 0.4, s * 0.12, s * 0.4, 0, s * 0.58); fillStroke(ctx, it.c2, 1.3);
    ctx.beginPath(); ctx.moveTo(0, s * 0.58);
    ctx.quadraticCurveTo(s * 0.3, s * 0.85, 0, s * 1.1);
    ctx.lineWidth = 1.8; ctx.strokeStyle = INK; ctx.stroke();
  },
  kite(ctx, it) {
    const s = it.s;
    tri(ctx, 0, -s * 0.85, s * 0.55, 0, 0, s * 0.75); fillStroke(ctx, it.c, 1.7);
    tri(ctx, 0, -s * 0.85, -s * 0.55, 0, 0, s * 0.75); fillStroke(ctx, it.c2, 1.7);
    ctx.beginPath(); ctx.moveTo(0, s * 0.75);
    ctx.quadraticCurveTo(s * 0.45, s * 1.05, s * 0.1, s * 1.35);
    ctx.lineWidth = 1.8; ctx.strokeStyle = INK; ctx.stroke();
    for (const t of [0.9, 1.12]) { circ(ctx, s * 0.28, s * t, s * 0.09); fillStroke(ctx, it.c, 1.2); }
  },
  teapot(ctx, it) {
    const s = it.s;
    ctx.beginPath(); ctx.ellipse(0, s * 0.15, s * 0.62, s * 0.52, 0, 0, Math.PI * 2); fillStroke(ctx, it.c);
    tri(ctx, s * 0.5, -s * 0.05, s * 1.0, -s * 0.5, s * 0.62, s * 0.3); fillStroke(ctx, it.c, 1.7);
    ctx.beginPath(); ctx.arc(-s * 0.68, s * 0.1, s * 0.34, Math.PI * 0.6, Math.PI * 1.7);
    ctx.lineWidth = s * 0.14; ctx.strokeStyle = it.c2; ctx.stroke();
    circ(ctx, 0, -s * 0.45, s * 0.16); fillStroke(ctx, it.c2, 1.4);
    if (it.v % 2) patternDots(ctx, it, 4, 'rgba(255,255,255,0.75)');
  },
  sign(ctx, it) {
    const s = it.s * 0.78; // boards sit smaller than the buildings around them
    line(ctx, 0, -s * 0.2, 0, s * 0.95, '#6b4a2f', 4.5);
    rr(ctx, -s * 0.75, -s * 0.85, s * 1.5, s * 0.72, s * 0.12); fillStroke(ctx, it.c);
    if (it.v % 3 === 0) { circ(ctx, 0, -s * 0.49, s * 0.22); fillStroke(ctx, it.c2, 1.5); }
    else if (it.v % 3 === 1) { tri(ctx, s * 0.35, -s * 0.72, s * 0.35, -s * 0.26, -s * 0.4, -s * 0.49); fillStroke(ctx, it.c2, 1.5); }
    else for (const dy of [-0.62, -0.38]) line(ctx, -s * 0.5, dy * s, s * 0.5, dy * s, it.c2, 3.2);
  },
  telescope(ctx, it) {
    const s = it.s;
    ctx.save(); ctx.rotate(-0.5);
    rr(ctx, -s * 0.85, -s * 0.2, s * 1.7, s * 0.4, s * 0.18); fillStroke(ctx, it.c);
    rr(ctx, s * 0.55, -s * 0.27, s * 0.4, s * 0.54, s * 0.12); fillStroke(ctx, it.c2, 1.6);
    ctx.restore();
    line(ctx, 0, s * 0.15, -s * 0.55, s * 0.95, '#5b4632', 4);
    line(ctx, 0, s * 0.15, s * 0.55, s * 0.95, '#5b4632', 4);
    line(ctx, 0, s * 0.15, 0, s * 0.95, '#5b4632', 3.4);
  },
  chest(ctx, it) {
    const s = it.s;
    rr(ctx, -s * 0.75, -s * 0.05, s * 1.5, s * 0.8, 4); fillStroke(ctx, it.c);
    ctx.beginPath(); ctx.arc(0, -s * 0.05, s * 0.75, Math.PI, 0); ctx.closePath(); fillStroke(ctx, it.c2);
    rr(ctx, -s * 0.14, -s * 0.3, s * 0.28, s * 0.45, 3); fillStroke(ctx, '#ffd166', 1.6);
    if (it.v % 2) for (const dx of [-0.5, 0.5]) { circ(ctx, dx * s, s * 0.35, s * 0.11); fillStroke(ctx, '#ffd166', 1.2); }
  },
};

export const ASYMMETRIC_KINDS = new Set([
  'bird', 'flag', 'boat', 'fish', 'teapot', 'sign', 'telescope', 'kite', 'snowman', 'house', 'cabin',
]);

export function drawItem(ctx, item) {
  const painter = paint[item.k];
  if (!painter) return;
  ctx.save();
  ctx.translate(item.x, item.y);
  if (item.f) ctx.scale(-1, 1);
  if (item.r) ctx.rotate(item.r);
  painter(ctx, item);
  ctx.restore();
}

export function itemRadius(item) {
  return Math.max(24, item.s * 0.95);
}
