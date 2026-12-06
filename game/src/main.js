// main.js — wires the attic together: the animation loop, the mouse, the
// dialogue bar, the win banner, and the hint button. Clicks land at once,
// the cursor always says what will answer back, and nothing ever waits.

const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');
const state = freshGameState();
let hoverId = null;
let lastDialogue = DIALOGUE.intro;

function showDialogue(line) {
  lastDialogue = line;
  const bar = document.getElementById('dialogue-bar');
  const speaker = document.getElementById('dialogue-speaker');
  const text = document.getElementById('dialogue-text');
  speaker.textContent = line.speaker;
  text.textContent = line.text;
  bar.classList.remove('pop');
  void bar.offsetWidth;
  bar.classList.add('pop');
  if (state.won) showWinBanner();
}

function showWinBanner() {
  const banner = document.getElementById('win-banner');
  banner.classList.add('visible');
  document.getElementById('win-moves').textContent =
    'Solved in ' + state.moves + ' clicks \u2014 the music box plays Grandfather\u2019s song.';
}

function hideWinBanner() {
  document.getElementById('win-banner').classList.remove('visible');
}

function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * (SCENE_W / rect.width),
    y: (event.clientY - rect.top) * (SCENE_H / rect.height),
  };
}

function hotspotAt(point) {
  let best = null;
  let bestDist = Infinity;
  for (const spot of HOTSPOTS) {
    if (spot.id === 'key' && state.keyTaken) continue;
    if (spot.id === 'oil' && state.oilTaken) continue;
    const dx = point.x - spot.x;
    const dy = point.y - spot.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist <= spot.r && dist < bestDist) {
      best = spot;
      bestDist = dist;
    }
  }
  return best;
}

canvas.addEventListener('mousemove', (event) => {
  const spot = hotspotAt(canvasPoint(event));
  const nextHover = spot ? spot.id : null;
  if (nextHover !== hoverId) {
    hoverId = nextHover;
    canvas.style.cursor = hoverId ? 'pointer' : 'default';
    const tip = document.getElementById('cursor-tip');
    if (hoverId) {
      tip.textContent = spot.label + (inventory.selected ? '  \u2014  use ' + INVENTORY_ITEMS[inventory.selected].name : '');
      tip.classList.add('visible');
    } else {
      tip.classList.remove('visible');
    }
  }
  if (hoverId) {
    const tip = document.getElementById('cursor-tip');
    tip.style.left = event.clientX + 14 + 'px';
    tip.style.top = event.clientY + 12 + 'px';
  }
});

canvas.addEventListener('mouseleave', () => {
  hoverId = null;
  canvas.style.cursor = 'default';
  document.getElementById('cursor-tip').classList.remove('visible');
});

canvas.addEventListener('click', (event) => {
  const spot = hotspotAt(canvasPoint(event));
  if (!spot) return;
  const line = inventory.selected
    ? useItemOn(state, inventory.selected, spot.id)
    : inspectHotspot(state, spot.id);
  showDialogue(line);
});

document.getElementById('hint-button').addEventListener('click', () => {
  showDialogue({ speaker: 'Hint', text: nextHint(state) });
});

document.getElementById('restart-button').addEventListener('click', () => {
  const fresh = freshGameState();
  Object.assign(state, fresh);
  inventory.reset();
  renderInventory();
  hideWinBanner();
  showDialogue(DIALOGUE.intro);
});

document.getElementById('play-again-button').addEventListener('click', () => {
  const fresh = freshGameState();
  Object.assign(state, fresh);
  inventory.reset();
  renderInventory();
  hideWinBanner();
  showDialogue(DIALOGUE.intro);
});

// Animation loop: repaint the scene every frame so halos pulse, the crow's
// wind-up key turns, and the lantern flame flickers.
function frame(time) {
  drawScene(ctx, state, hoverId, time);
  requestAnimationFrame(frame);
}

function startGame() {
  renderInventory();
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  if (shot) {
    const line = applyShotPreset(state, shot);
    renderInventory();
    showDialogue(line);
  } else {
    showDialogue(DIALOGUE.intro);
  }
  requestAnimationFrame(frame);
}

startGame();
