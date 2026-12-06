// inventory.js — the strip at the bottom of the screen: two objects, drawn
// as little painted icons, clicked to pick one up for use on the scene.

const INVENTORY_ITEMS = {
  key: { id: 'key', name: 'Brass Key', hint: ' shaped like a tiny crow' },
  oil: { id: 'oil', name: 'Oil Can', hint: ' full of lamp oil' },
};

// The player's pockets: an ordered list of item ids.
const inventory = {
  items: [],
  selected: null,

  add(id) {
    if (!this.items.includes(id)) this.items.push(id);
  },
  has(id) {
    return this.items.includes(id);
  },
  select(id) {
    this.selected = this.selected === id ? null : id;
  },
  clearSelection() {
    this.selected = null;
  },
  reset() {
    this.items = [];
    this.selected = null;
  },
};

function renderInventory() {
  const strip = document.getElementById('inventory-strip');
  strip.innerHTML = '';
  const slots = ['key', 'oil'];
  for (const id of slots) {
    const slot = document.createElement('div');
    slot.className = 'inv-slot';
    if (inventory.has(id)) {
      slot.classList.add('filled');
      if (inventory.selected === id) slot.classList.add('selected');
      slot.title = INVENTORY_ITEMS[id].name + ' — click to pick it up, then click something in the scene';
      const icon = document.createElement('canvas');
      icon.width = 56;
      icon.height = 56;
      icon.className = 'inv-icon';
      drawInventoryIcon(icon.getContext('2d'), id);
      const label = document.createElement('span');
      label.className = 'inv-label';
      label.textContent = INVENTORY_ITEMS[id].name;
      slot.appendChild(icon);
      slot.appendChild(label);
      slot.addEventListener('click', () => {
        inventory.select(id);
        renderInventory();
        showDialogue({
          speaker: 'Mira',
          text: inventory.selected === id
            ? 'Holding the ' + INVENTORY_ITEMS[id].name.toLowerCase() + '. Now, what needs it?'
            : 'Put the ' + INVENTORY_ITEMS[id].name.toLowerCase() + ' away.',
        });
      });
    } else {
      slot.classList.add('empty');
      const ghost = document.createElement('span');
      ghost.className = 'inv-empty';
      ghost.textContent = '· · ·';
      slot.appendChild(ghost);
    }
    strip.appendChild(slot);
  }
  const count = document.getElementById('inventory-count');
  count.textContent = inventory.items.length + ' / 2 objects';
}

// Tiny painted icons for the inventory strip, drawn in code.
function drawInventoryIcon(ctx, id) {
  ctx.clearRect(0, 0, 56, 56);
  if (id === 'key') {
    ctx.save();
    ctx.translate(28, 28);
    ctx.rotate(-0.5);
    ctx.fillStyle = '#e8c33c';
    ctx.beginPath();
    ctx.arc(-12, 0, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#c9a227';
    ctx.fillRect(-5, -3.5, 26, 7);
    ctx.fillRect(12, 3.5, 4, 9);
    ctx.fillRect(19, 3.5, 4, 9);
    ctx.fillStyle = '#fff3b0';
    ctx.beginPath();
    ctx.arc(-12, 0, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else if (id === 'oil') {
    ctx.save();
    ctx.translate(28, 30);
    ctx.fillStyle = '#c9a227';
    ctx.beginPath();
    ctx.ellipse(0, 6, 17, 19, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#a8841c';
    ctx.fillRect(-6, -18, 12, 10);
    ctx.beginPath();
    ctx.moveTo(12, -4);
    ctx.lineTo(26, -18);
    ctx.lineTo(29, -13);
    ctx.lineTo(15, 2);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#f4d35e';
    ctx.beginPath();
    ctx.arc(-4, 2, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}
