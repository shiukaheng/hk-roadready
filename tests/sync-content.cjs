const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const cards = JSON.parse(fs.readFileSync(path.join(root, 'content/cards.json'), 'utf8'));
const output = `/* Generated from content/cards.json for file:// compatibility. */\nwindow.HK_CARDS = ${JSON.stringify(cards, null, 2)};\n`;
fs.writeFileSync(path.join(root, 'content/cards.js'), output);
console.log(`Synced ${cards.length} cards to content/cards.js`);
