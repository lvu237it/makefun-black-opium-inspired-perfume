import fs from 'node:fs';

const text = `Black Opium-Inspired DIY Perfume (10 ml roll-on, beginner)
Carrier: fractionated coconut oil 8.3 g.
Top (spark): pear accord (10% in carrier) 0.25 g, pink pepper EO 0.10 g.
Heart (white flowers): jasmine absolute (10%) 0.35 g, orange blossom absolute (10%) 0.30 g.
Base (dark gourmand): coffee absolute (5%) 0.40 g, vanilla CO2/extract (10%) 0.45 g, patchouli EO 0.15 g, cedarwood Virginia EO 0.20 g.
Total aroma: 2.2 g (22%). How: weigh in a 10 ml bottle base->heart->top, add carrier, cap, roll to mix. Rest 72 h; matures 2 weeks. Patch test; keep off sun on skin (citrus/spice caution minimal). Label bottle & date.`;

fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/entry.txt', text, 'utf8');
