// shots.js — deterministic scene presets for the screenshots, so each shot
// shows the game at a real, reachable state: the start, pockets full, the
// lantern lit, and the win. The same states come from playing, click by click.

function applyShotPreset(state, shot) {
  inventory.reset();
  if (shot === 'start') {
    return DIALOGUE.intro;
  }
  if (shot === 'items') {
    state.keyTaken = true;
    state.oilTaken = true;
    inventory.add('key');
    inventory.add('oil');
    return DIALOGUE.crowHasKey;
  }
  if (shot === 'lantern') {
    state.keyTaken = true;
    state.oilTaken = true;
    state.lanternLit = true;
    inventory.add('key');
    inventory.add('oil');
    return DIALOGUE.lanternLit;
  }
  if (shot === 'win') {
    state.keyTaken = true;
    state.oilTaken = true;
    state.lanternLit = true;
    state.chestOpen = true;
    state.crowMet = true;
    state.won = true;
    state.moves = 5;
    inventory.add('key');
    inventory.add('oil');
    return DIALOGUE.crowWon;
  }
  return DIALOGUE.intro;
}
