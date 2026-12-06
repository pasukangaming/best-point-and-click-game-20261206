// scene.js — paints the clockmaker's attic on the canvas and knows where
// every clickable thing lives. All art is drawn in code: wood, brass, glass
// and cloth, no image files, so the game loads with zero network requests.

const SCENE_W = 1280;
const SCENE_H = 720;

// Hotspot geometry, shared with main.js for clicks and hover.
// Each hotspot: id, label, x, y, radius, and a draw hook name.
const HOTSPOTS = [
  { id: 'key', label: 'Brass Key', x: 268, y: 512, r: 42 },
  { id: 'oil', label: 'Oil Can', x: 1012, y: 268, r: 44 },
  { id: 'crow', label: 'Clockwork Crow', x: 872, y: 330, r: 58 },
  { id: 'lantern', label: 'Brass Lantern', x: 640, y: 218, r: 52 },
  { id: 'chest', label: 'Old Chest', x: 1058, y: 566, r: 74 },
  { id: 'mira', label: 'Mira', x: 560, y: 430, r: 70 },
];

function drawScene(ctx, state, hoverId, time) {
  paintWall(ctx, state);
  paintWindow(ctx, state, time);
  paintBeams(ctx);
  paintShelf(ctx, state, time);
  paintWorkbench(ctx, state, time);
  paintLantern(ctx, state, time);
  paintCrow(ctx, state, time);
  paintMira(ctx, state, time);
  paintChest(ctx, state, time);
  paintRug(ctx);
  paintHotspotHalos(ctx, state, hoverId, time);
  if (state.lanternLit) paintLanternGlow(ctx, time);
  if (state.chestOpen) paintChestGlow(ctx, time);
  paintLabels(ctx, state, time);
}

function paintWall(ctx, state) {
  const wall = ctx.createLinearGradient(0, 0, 0, SCENE_H);
  wall.addColorStop(0, '#6b4a2f');
  wall.addColorStop(0.55, '#7d5a38');
  wall.addColorStop(1, '#5a3d26');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, SCENE_W, SCENE_H);
  // Wooden planks.
  ctx.strokeStyle = 'rgba(46,28,14,0.55)';
  ctx.lineWidth = 2;
  for (let x = 0; x <= SCENE_W; x += 96) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 560);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(0, 560);
  ctx.lineTo(SCENE_W, 560);
  ctx.stroke();
  // Floor planks.
  const floor = ctx.createLinearGradient(0, 560, 0, SCENE_H);
  floor.addColorStop(0, '#4c3220');
  floor.addColorStop(1, '#33220f');
  ctx.fillStyle = floor;
  ctx.fillRect(0, 560, SCENE_W, 160);
  ctx.strokeStyle = 'rgba(20,12,5,0.6)';
  for (let x = 0; x <= SCENE_W; x += 128) {
    ctx.beginPath();
    ctx.moveTo(x, 560);
    ctx.lineTo(x - 24, SCENE_H);
    ctx.stroke();
  }
  // Dust motes drifting in the gloom.
  ctx.fillStyle = 'rgba(255,236,190,0.35)';
  const motes = [[180, 180], [520, 120], [760, 300], [980, 150], [340, 320], [1120, 420]];
  for (const [mx, my] of motes) {
    ctx.beginPath();
    ctx.arc(mx, my + Math.sin((Date.now() / 2400) + mx) * 4, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
}

function paintWindow(ctx, state, time) {
  const cx = 1120;
  const cy = 130;
  const r = 86;
  // Night sky.
  const sky = ctx.createRadialGradient(cx - 20, cy - 24, 8, cx, cy, r);
  sky.addColorStop(0, '#2c3e6e');
  sky.addColorStop(1, '#101a38');
  ctx.fillStyle = sky;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
  // Stars.
  ctx.fillStyle = '#ffe9a8';
  const stars = [[1080, 80], [1150, 96], [1096, 150], [1170, 140], [1052, 120]];
  for (const [sx, sy] of stars) {
    ctx.beginPath();
    ctx.arc(sx, sy, 2.4, 0, Math.PI * 2);
    ctx.fill();
  }
  // Moon.
  ctx.fillStyle = '#f7ead0';
  ctx.beginPath();
  ctx.arc(cx + 26, cy - 30, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d9c9a4';
  ctx.beginPath();
  ctx.arc(cx + 20, cy - 36, 4, 0, Math.PI * 2);
  ctx.arc(cx + 32, cy - 22, 3, 0, Math.PI * 2);
  ctx.fill();
  // Window frame: brass ring and crossbars.
  ctx.strokeStyle = '#8a6a2f';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(cx - r, cy);
  ctx.lineTo(cx + r, cy);
  ctx.moveTo(cx, cy - r);
  ctx.lineTo(cx, cy + r);
  ctx.stroke();
  // Moonlight pool on the floor.
  ctx.fillStyle = 'rgba(190,205,255,0.10)';
  ctx.beginPath();
  ctx.ellipse(1060, 620, 150, 26, 0, 0, Math.PI * 2);
  ctx.fill();
}

function paintBeams(ctx) {
  ctx.fillStyle = '#3d2716';
  ctx.save();
  ctx.translate(0, 0);
  // Two sloped roof beams.
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(300, 0);
  ctx.lineTo(120, 150);
  ctx.lineTo(0, 150);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(SCENE_W, 0);
  ctx.lineTo(SCENE_W - 260, 0);
  ctx.lineTo(SCENE_W - 90, 130);
  ctx.lineTo(SCENE_W, 130);
  ctx.closePath();
  ctx.fill();
  // Crossbeam the lantern hangs from.
  ctx.fillRect(0, 148, SCENE_W, 16);
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.fillRect(0, 160, SCENE_W, 4);
  ctx.restore();
}

function paintShelf(ctx, state, time) {
  // Shelf board on the right wall, holding the oil can and jars.
  ctx.fillStyle = '#4a2f1c';
  ctx.fillRect(930, 300, 220, 14);
  ctx.fillStyle = '#33200f';
  ctx.fillRect(940, 314, 10, 26);
  ctx.fillRect(1130, 314, 10, 26);
  // Two glass jars.
  drawJar(ctx, 962, 262, '#7fae8a');
  drawJar(ctx, 1090, 258, '#b08a4f');
  // The oil can, brass with a long spout (only until taken).
  if (!state.oilTaken) {
    const bob = Math.sin(time / 500) * 1.5;
    ctx.save();
    ctx.translate(1012, 268 + bob);
    ctx.fillStyle = '#c9a227';
    ctx.beginPath();
    ctx.ellipse(0, 8, 26, 30, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#a8841c';
    ctx.fillRect(-8, -26, 16, 14);
    ctx.beginPath();
    ctx.moveTo(18, -6);
    ctx.lineTo(44, -26);
    ctx.lineTo(48, -18);
    ctx.lineTo(22, 4);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#f4d35e';
    ctx.beginPath();
    ctx.arc(-6, 0, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function drawJar(ctx, x, y, tint) {
  ctx.fillStyle = tint;
  ctx.globalAlpha = 0.85;
  ctx.beginPath();
  ctx.ellipse(x, y, 16, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#3a2a18';
  ctx.fillRect(x - 10, y - 28, 20, 8);
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.fillRect(x - 10, y - 14, 4, 20);
}

function paintWorkbench(ctx, state, time) {
  // Bench on the left.
  ctx.fillStyle = '#54371f';
  ctx.fillRect(120, 500, 340, 22);
  ctx.fillStyle = '#3c2512';
  ctx.fillRect(136, 522, 16, 90);
  ctx.fillRect(428, 522, 16, 90);
  // Gears and tools scattered on it.
  ctx.fillStyle = '#8a6a2f';
  drawGear(ctx, 180, 488, 16);
  drawGear(ctx, 380, 490, 12);
  ctx.strokeStyle = '#2c1c0e';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(330, 478);
  ctx.lineTo(360, 500);
  ctx.stroke();
  // The brass key, glinting (only until taken).
  if (!state.keyTaken) {
    const glint = 0.6 + 0.4 * Math.sin(time / 350);
    ctx.save();
    ctx.translate(268, 512);
    ctx.rotate(-0.35);
    ctx.fillStyle = '#e8c33c';
    ctx.beginPath();
    ctx.arc(-16, 0, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#c9a227';
    ctx.fillRect(-8, -4, 34, 8);
    ctx.fillRect(16, 4, 5, 12);
    ctx.fillRect(24, 4, 5, 12);
    ctx.fillStyle = `rgba(255,255,255,${glint})`;
    ctx.beginPath();
    ctx.arc(-16, 0, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  // A half-finished clockwork bird on the bench.
  ctx.fillStyle = '#7a5a28';
  ctx.beginPath();
  ctx.ellipse(330, 496, 22, 12, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawGear(ctx, x, y, r) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#8a6a2f';
  for (let i = 0; i < 8; i++) {
    ctx.rotate(Math.PI / 4);
    ctx.fillRect(-2.5, -r - 5, 5, 6);
  }
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#54371f';
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function paintLantern(ctx, state, time) {
  // Hangs from the crossbeam by a chain, centre of the room.
  ctx.strokeStyle = '#2c1c0e';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(640, 164);
  ctx.lineTo(640, 186);
  ctx.stroke();
  const flame = state.lanternLit;
  const flicker = flame ? Math.sin(time / 90) * 3 : 0;
  ctx.save();
  ctx.translate(640, 218);
  // Brass cap and base.
  ctx.fillStyle = '#8a6a2f';
  ctx.beginPath();
  ctx.moveTo(-26, -22);
  ctx.lineTo(26, -22);
  ctx.lineTo(16, -32);
  ctx.lineTo(-16, -32);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(-26, 18, 52, 8);
  // Glass.
  ctx.fillStyle = flame ? 'rgba(255,214,120,0.9)' : 'rgba(160,170,180,0.35)';
  ctx.fillRect(-22, -22, 44, 40);
  ctx.strokeStyle = '#5a451a';
  ctx.lineWidth = 3;
  ctx.strokeRect(-22, -22, 44, 40);
  // Flame.
  if (flame) {
    ctx.fillStyle = '#ffb703';
    ctx.beginPath();
    ctx.ellipse(0, 2 + flicker * 0.4, 8, 14 + flicker, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff3b0';
    ctx.beginPath();
    ctx.ellipse(0, 6, 4, 7, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function paintCrow(ctx, state, time) {
  // Brass perch stand, then the clockwork crow on it.
  ctx.fillStyle = '#5a451a';
  ctx.fillRect(866, 372, 12, 60);
  ctx.beginPath();
  ctx.ellipse(872, 436, 34, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.save();
  ctx.translate(872, 330);
  const bob = Math.sin(time / 600) * 2;
  ctx.translate(0, bob);
  // Body: dark brass with copper belly.
  ctx.fillStyle = '#2e2a26';
  ctx.beginPath();
  ctx.ellipse(0, 0, 30, 38, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#b87333';
  ctx.beginPath();
  ctx.ellipse(0, 12, 20, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  // Wing with gear teeth.
  ctx.fillStyle = '#1d1a17';
  ctx.beginPath();
  ctx.ellipse(-24, 4, 12, 26, 0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c9a227';
  drawGear(ctx, -24, 4, 7);
  // Head, beak, key-wound eye.
  ctx.fillStyle = '#2e2a26';
  ctx.beginPath();
  ctx.arc(6, -38, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8c33c';
  ctx.beginPath();
  ctx.moveTo(20, -42);
  ctx.lineTo(38, -36);
  ctx.lineTo(20, -30);
  ctx.closePath();
  ctx.fill();
  // Glowing eye: brighter when the crow has something to say.
  ctx.fillStyle = state.crowMet ? '#7df9ff' : '#ffd166';
  ctx.beginPath();
  ctx.arc(10, -42, 4.5, 0, Math.PI * 2);
  ctx.fill();
  // Wind-up key on its back, slowly turning.
  ctx.save();
  ctx.translate(-14, -30);
  ctx.rotate(time / 1200);
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-14, 0);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(-18, 0, 3, 8, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
  // Tail feathers.
  ctx.strokeStyle = '#1d1a17';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-14, 32);
  ctx.lineTo(-30, 58);
  ctx.moveTo(-4, 34);
  ctx.lineTo(-12, 62);
  ctx.stroke();
  ctx.restore();
}

function paintMira(ctx, state, time) {
  // Mira, the young tinkerer: teal coat, brown bun, brass goggles on her head.
  const sway = Math.sin(time / 800) * 2;
  ctx.save();
  ctx.translate(560 + sway, 430);
  // Boots and legs.
  ctx.fillStyle = '#3a2a18';
  ctx.fillRect(-16, 96, 12, 26);
  ctx.fillRect(6, 96, 12, 26);
  // Teal coat.
  ctx.fillStyle = '#1f7a6d';
  ctx.beginPath();
  ctx.moveTo(-34, 96);
  ctx.lineTo(-26, 10);
  ctx.lineTo(26, 10);
  ctx.lineTo(34, 96);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#155e53';
  ctx.fillRect(-26, 10, 52, 10);
  // Brass buttons.
  ctx.fillStyle = '#e8c33c';
  ctx.beginPath();
  ctx.arc(0, 34, 3.5, 0, Math.PI * 2);
  ctx.arc(0, 54, 3.5, 0, Math.PI * 2);
  ctx.arc(0, 74, 3.5, 0, Math.PI * 2);
  ctx.fill();
  // Arms: one resting, one pointing toward the room.
  ctx.strokeStyle = '#1f7a6d';
  ctx.lineWidth = 12;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-24, 26);
  ctx.lineTo(-38, 66);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(24, 26);
  ctx.lineTo(52, 44);
  ctx.stroke();
  ctx.fillStyle = '#f2c9a0';
  ctx.beginPath();
  ctx.arc(-38, 70, 7, 0, Math.PI * 2);
  ctx.arc(54, 46, 7, 0, Math.PI * 2);
  ctx.fill();
  // Head.
  ctx.fillStyle = '#f2c9a0';
  ctx.beginPath();
  ctx.arc(0, -18, 24, 0, Math.PI * 2);
  ctx.fill();
  // Hair: brown bun and fringe.
  ctx.fillStyle = '#5a3a1e';
  ctx.beginPath();
  ctx.arc(0, -26, 25, Math.PI, 0);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, -44, 11, 0, Math.PI * 2);
  ctx.fill();
  // Eyes and smile.
  ctx.fillStyle = '#241708';
  ctx.beginPath();
  ctx.arc(-9, -18, 2.6, 0, Math.PI * 2);
  ctx.arc(9, -18, 2.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8a4a2a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, -10, 7, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  // Brass goggles pushed up on her forehead.
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(-10, -34, 8, 0, Math.PI * 2);
  ctx.arc(10, -34, 8, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-2, -34);
  ctx.lineTo(2, -34);
  ctx.stroke();
  ctx.restore();
}

function paintChest(ctx, state, time) {
  // Old oak chest, bottom right, with a crow-shaped keyhole.
  ctx.save();
  ctx.translate(1058, 566);
  ctx.fillStyle = '#4a2f1c';
  ctx.fillRect(-78, -44, 156, 88);
  ctx.fillStyle = '#5d3d24';
  ctx.beginPath();
  ctx.ellipse(0, -44, 78, 30, 0, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = '#3c2512';
  ctx.fillRect(-78, -16, 156, 6);
  // Brass bands.
  ctx.fillStyle = '#8a6a2f';
  ctx.fillRect(-58, -46, 12, 90);
  ctx.fillRect(46, -46, 12, 90);
  if (state.chestOpen) {
    // Lid swung open, golden light spilling out.
    ctx.save();
    ctx.translate(0, -46);
    ctx.rotate(-1.9);
    ctx.fillStyle = '#5d3d24';
    ctx.fillRect(-78, -30, 156, 30);
    ctx.restore();
    const glow = ctx.createRadialGradient(0, -30, 4, 0, -30, 110);
    glow.addColorStop(0, 'rgba(255,214,120,0.95)');
    glow.addColorStop(1, 'rgba(255,214,120,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, -30, 110, 0, Math.PI * 2);
    ctx.fill();
    // The music box, open, with a tiny dancing figure.
    ctx.fillStyle = '#c9a227';
    ctx.fillRect(-26, -40, 52, 26);
    ctx.fillStyle = '#7a4a1e';
    ctx.beginPath();
    ctx.arc(0, -52, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f7ead0';
    ctx.fillRect(-3, -72, 6, 18);
    ctx.beginPath();
    ctx.arc(0, -76, 6, 0, Math.PI * 2);
    ctx.fill();
    // Music notes floating up.
    ctx.fillStyle = '#ffe9a8';
    ctx.font = 'bold 26px Georgia, serif';
    ctx.fillText('♪', -52, -84 - Math.sin(time / 300) * 6);
    ctx.fillText('♫', 34, -96 - Math.cos(time / 280) * 6);
  } else {
    // Keyhole shaped like a tiny crow.
    ctx.fillStyle = '#241708';
    ctx.beginPath();
    ctx.arc(0, -6, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(-2.5, -2, 5, 12);
    ctx.fillStyle = '#c9a227';
    ctx.beginPath();
    ctx.arc(0, -6, 10, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

function paintRug(ctx) {
  ctx.fillStyle = '#7a2e2e';
  ctx.beginPath();
  ctx.ellipse(620, 640, 210, 30, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(620, 640, 180, 22, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(620, 640, 120, 14, 0, 0, Math.PI * 2);
  ctx.stroke();
}

function paintHotspotHalos(ctx, state, hoverId, time) {
  for (const spot of HOTSPOTS) {
    if (spot.id === 'key' && state.keyTaken) continue;
    if (spot.id === 'oil' && state.oilTaken) continue;
    const pulse = 0.5 + 0.3 * Math.sin(time / 400 + spot.x);
    const isHover = hoverId === spot.id;
    ctx.strokeStyle = isHover
      ? `rgba(255,233,140,0.95)`
      : `rgba(255,233,140,${pulse * 0.55})`;
    ctx.lineWidth = isHover ? 3.5 : 2;
    ctx.setLineDash(isHover ? [] : [6, 6]);
    ctx.beginPath();
    ctx.arc(spot.x, spot.y, spot.r + (isHover ? 6 : 0), 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    // Small sparkle dot above each usable thing.
    ctx.fillStyle = `rgba(255,233,140,${0.55 + 0.35 * Math.sin(time / 300 + spot.y)})`;
    ctx.beginPath();
    ctx.arc(spot.x + spot.r * 0.55, spot.y - spot.r * 0.7, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }
}

function paintLanternGlow(ctx, time) {
  const flicker = 0.75 + 0.1 * Math.sin(time / 110) + 0.05 * Math.sin(time / 47);
  const glow = ctx.createRadialGradient(640, 218, 20, 640, 218, 460);
  glow.addColorStop(0, `rgba(255,200,90,${0.30 * flicker})`);
  glow.addColorStop(1, 'rgba(255,200,90,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, SCENE_W, SCENE_H);
}

function paintChestGlow(ctx, time) {
  const glow = ctx.createRadialGradient(1058, 540, 10, 1058, 540, 260);
  glow.addColorStop(0, `rgba(255,214,120,${0.25 + 0.08 * Math.sin(time / 350)})`);
  glow.addColorStop(1, 'rgba(255,214,120,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(700, 260, 580, 460);
}

function paintLabels(ctx, state, time) {
  // Small brass nameplates under the things you can click, so every
  // hotspot reads as usable at a glance.
  ctx.font = '600 13px Georgia, serif';
  ctx.textAlign = 'center';
  const labels = [
    { id: 'key', x: 268, y: 566, text: 'Brass Key' },
    { id: 'oil', x: 1012, y: 318, text: 'Oil Can' },
    { id: 'crow', x: 872, y: 452, text: 'Clockwork Crow' },
    { id: 'lantern', x: 640, y: 268, text: 'Brass Lantern' },
    { id: 'chest', x: 1058, y: 632, text: 'Old Chest' },
  ];
  for (const item of labels) {
    if (item.id === 'key' && state.keyTaken) continue;
    if (item.id === 'oil' && state.oilTaken) continue;
    const w = ctx.measureText(item.text).width + 16;
    ctx.fillStyle = 'rgba(30,20,10,0.78)';
    roundRect(ctx, item.x - w / 2, item.y, w, 20, 9);
    ctx.fill();
    ctx.strokeStyle = 'rgba(201,162,39,0.8)';
    ctx.lineWidth = 1;
    roundRect(ctx, item.x - w / 2, item.y, w, 20, 9);
    ctx.stroke();
    ctx.fillStyle = '#ffe9a8';
    ctx.fillText(item.text, item.x, item.y + 14);
  }
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
