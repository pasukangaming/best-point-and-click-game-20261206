// puzzles.js — the attic's little state machine. The chain is a story, not
// a combination puzzle: find the key, oil the lantern, and only in the light
// can the key open the chest and wake the music box.

function freshGameState() {
  return {
    keyTaken: false,
    oilTaken: false,
    lanternLit: false,
    chestOpen: false,
    crowMet: false,
    won: false,
    moves: 0,
  };
}

// What happens when Mira clicks a hotspot with nothing selected.
function inspectHotspot(state, id) {
  state.moves += 1;
  if (id === 'key') {
    if (state.keyTaken) return DIALOGUE.nothingHere;
    state.keyTaken = true;
    inventory.add('key');
    renderInventory();
    return DIALOGUE.keyTaken;
  }
  if (id === 'oil') {
    if (state.oilTaken) return DIALOGUE.nothingHere;
    state.oilTaken = true;
    inventory.add('oil');
    renderInventory();
    return DIALOGUE.oilTaken;
  }
  if (id === 'crow') {
    state.crowMet = true;
    return crowLine(state);
  }
  if (id === 'mira') return DIALOGUE.miraClick;
  if (id === 'lantern') return lanternLine(state);
  if (id === 'chest') return chestLine(state);
  return DIALOGUE.nothingHere;
}

// What happens when Mira clicks a hotspot while holding an inventory item.
function useItemOn(state, itemId, targetId) {
  state.moves += 1;
  inventory.clearSelection();
  renderInventory();
  if (targetId === 'lantern' && itemId === 'oil') {
    if (state.lanternLit) return DIALOGUE.lanternAlreadyLit;
    state.lanternLit = true;
    return DIALOGUE.useOilOnLantern;
  }
  if (targetId === 'chest' && itemId === 'key') {
    if (state.chestOpen) return DIALOGUE.chestOpen;
    if (!state.lanternLit) return DIALOGUE.chestLockedDark;
    state.chestOpen = true;
    state.won = true;
    return DIALOGUE.useKeyOnChest;
  }
  if (targetId === 'lantern') return DIALOGUE.lanternWrongItem;
  if (targetId === 'chest') return DIALOGUE.chestWrongItem;
  if (targetId === 'crow') {
    return {
      speaker: 'Clockwork Crow',
      text: 'CAW! I am not a shelf, girl. Keep your ' + INVENTORY_ITEMS[itemId].name.toLowerCase() + '.',
    };
  }
  return {
    speaker: 'Mira',
    text: 'The ' + INVENTORY_ITEMS[itemId].name.toLowerCase() + ' doesn\u2019t belong there.',
  };
}

// One-sentence hint for the hint button: always points at the next true step.
function nextHint(state) {
  if (!state.keyTaken) return 'The brass key glints on the workbench, left of Mira.';
  if (!state.oilTaken) return 'The oil can waits on the shelf, right side, under the round window.';
  if (!state.lanternLit) return 'Pick the oil can in your pockets, then click the brass lantern.';
  if (!state.chestOpen) return 'Pick the brass key in your pockets, then click the old chest.';
  return 'The music box is playing. The attic is awake \u2014 you did it!';
}
