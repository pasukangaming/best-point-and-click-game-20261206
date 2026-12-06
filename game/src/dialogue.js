// dialogue.js — every line anyone says in the attic, and the crow's memory.
// The crow remembers what Mira has done: its lines change after the key is
// found, after the lantern is lit, and after the chest is opened, so the
// scene is worth re-reading instead of clicking everything with everything.

const DIALOGUE = {
  intro: {
    speaker: 'Mira',
    text: 'The attic again. Grandfather\u2019s chest is locked, the lantern is dry, and that crow is watching me. Again.',
  },
  miraClick: {
    speaker: 'Mira',
    text: 'Me? I\u2019m Mira, tinkerer of broken things. The chest holds Grandfather\u2019s song \u2014 I just have to wake it up.',
  },
  crowFirst: {
    speaker: 'Clockwork Crow',
    text: 'CAW! The key sleeps on the workbench, girl. The lantern thirsts for oil from the shelf. Mind your manners.',
  },
  crowHasKey: {
    speaker: 'Clockwork Crow',
    text: 'You found the key! But the dark still hides the keyhole. Light the lantern first, or you\u2019ll fumble till dawn.',
  },
  crowLit: {
    speaker: 'Clockwork Crow',
    text: 'Light! Oh, I remember light. Now the chest will show you its keyhole. Go on \u2014 wind the song back to life.',
  },
  crowWon: {
    speaker: 'Clockwork Crow',
    text: 'The music box! CAW! I knew the song all along. You did it, Mira. The attic is awake again.',
  },
  keyTaken: {
    speaker: 'Mira',
    text: 'The brass key! Cold, heavy, and shaped like a tiny crow. This must open the old chest.',
  },
  oilTaken: {
    speaker: 'Mira',
    text: 'Oil can, full and sloshy. The lantern has been thirsty for years.',
  },
  lanternDry: {
    speaker: 'Mira',
    text: 'The lantern is dry as a bone. It needs oil \u2014 the can on the shelf should do it.',
  },
  lanternLit: {
    speaker: 'Mira',
    text: 'There! Warm light spills across the floor\u2026 and look, the chest\u2019s keyhole is glowing in it.',
  },
  lanternAlreadyLit: {
    speaker: 'Mira',
    text: 'The lantern burns steady and warm. The whole attic feels less like a held breath.',
  },
  chestLockedNoKey: {
    speaker: 'Mira',
    text: 'Locked tight. The keyhole is shaped like a tiny crow \u2014 I need the brass key from the workbench.',
  },
  chestLockedDark: {
    speaker: 'Mira',
    text: 'I have the key, but I can\u2019t see the keyhole in this gloom. Light the lantern first.',
  },
  chestWrongItem: {
    speaker: 'Mira',
    text: 'That won\u2019t open it. The chest wants its brass key, nothing else.',
  },
  lanternWrongItem: {
    speaker: 'Mira',
    text: 'The lantern doesn\u2019t want that. It wants oil \u2014 the can on the shelf.',
  },
  chestOpen: {
    speaker: 'Mira',
    text: 'It\u2019s open! Grandfather\u2019s music box, playing his song after all these years\u2026',
  },
  useKeyOnChest: {
    speaker: 'Mira',
    text: 'The key turns with a click like a heartbeat. The chest is open!',
  },
  useOilOnLantern: {
    speaker: 'Mira',
    text: 'Glug, glug\u2026 and the wick catches! Light floods the attic.',
  },
  nothingHere: {
    speaker: 'Mira',
    text: 'Nothing to take here. The attic keeps what it keeps.',
  },
};

// Pick the crow's line from what has already happened: the bird remembers.
function crowLine(state) {
  if (state.chestOpen) return DIALOGUE.crowWon;
  if (state.lanternLit) return DIALOGUE.crowLit;
  if (state.keyTaken) return DIALOGUE.crowHasKey;
  return DIALOGUE.crowFirst;
}

function lanternLine(state) {
  if (state.lanternLit) return DIALOGUE.lanternAlreadyLit;
  return DIALOGUE.lanternDry;
}

function chestLine(state) {
  if (state.chestOpen) return DIALOGUE.chestOpen;
  if (!state.keyTaken) return DIALOGUE.chestLockedNoKey;
  if (!state.lanternLit) return DIALOGUE.chestLockedDark;
  return DIALOGUE.chestLockedNoKey;
}
