/* The ten looks of the lookbook. Spots are % of the photo (x, y). kind: kurta | bottom | dupatta | blouse | lehenga.
   Every spot points at a piece of the same set (they are sold together); `pair` is a separate product styled alongside. */
window.LOOKS = [
  { id: 'emerald-noor-sharara-set', title: 'The Emerald Hour', occ: 'Sangeet', line: 'Georgette that catches the air. Made for the dance floor, finished for the photos.', a: .8,
    spots: [['dupatta', 72, 17], ['kurta', 50, 42], ['bottom', 44, 84]], detail: 'emerald-noor-sharara-set-3', pair: 'golden-bloom-anarkali-set' },
  { id: 'olive-rangoli-anarkali-set', title: 'Rangoli in Motion', occ: 'Wedding Guest', line: 'An olive anarkali with a hem that keeps turning after you stop.', a: .8,
    spots: [['kurta', 52, 30], ['kurta', 28, 70, 'The flare'], ['bottom', 47, 93]], detail: 'olive-rangoli-anarkali-set-2', pair: 'emerald-noor-sharara-set' },
  { id: 'pista-haldi-kurti-set', title: 'Haldi Afternoon', occ: 'Everyday', line: 'Pista green and a turmeric dupatta. Light enough for a long day in the sun.', a: .8,
    spots: [['kurta', 36, 46], ['dupatta', 78, 34], ['bottom', 38, 86]], detail: 'pista-haldi-kurti-set-3', pair: 'mustard-gulnaar-kurti-set' },
  { id: 'peacock-noor-ensemble', title: 'Peacock Blue', occ: 'Festive', line: 'Deep peacock muslin with a printed dupatta worth wearing on its own.', a: .8,
    spots: [['kurta', 40, 36], ['dupatta', 62, 56], ['bottom', 44, 89]], detail: 'peacock-noor-ensemble-3', pair: 'rajwadi-peacock-suit' },
  { id: 'plus-4', title: 'Sea Glass, to 5XL', occ: 'Festive', line: 'Every look here comes in plus sizes. This one was cut for them first.', a: .75,
    spots: [['kurta', 50, 34], ['dupatta', 22, 62], ['kurta', 60, 82, 'The tiered hem']], detail: 'plus-4-3', pair: 'plus-size-1' },
  { id: 'rani-meadow-ensemble', title: 'Lotus Pond', occ: 'Festive', line: 'Aqua and rani pink, hand-painted lotuses. Colour that does the talking.', a: .8,
    spots: [['kurta', 36, 42], ['dupatta', 72, 48], ['bottom', 44, 90]], detail: 'rani-meadow-ensemble-3', pair: 'gulabi-champa-ensemble' },
  { id: 'golden-bloom-anarkali-set', title: 'Gold Leaf', occ: 'Wedding Guest', line: 'Soft gold georgette with painted blooms, for the mehendi and the morning after.', a: .8,
    spots: [['kurta', 44, 44], ['dupatta', 70, 40], ['bottom', 46, 92]], detail: 'golden-bloom-anarkali-set-3', pair: 'olive-rangoli-anarkali-set' },
  { id: 'rustic-chidiya-ensemble', title: 'Terracotta Sparrows', occ: 'Everyday', line: 'Embroidered chidiya on warm rust muslin. Your easiest good outfit.', a: .8,
    spots: [['kurta', 56, 44], ['dupatta', 24, 46], ['bottom', 44, 93]], detail: 'rustic-chidiya-ensemble-3', pair: 'rustaan-bagh-ensemble' },
  { id: 'rajwadi-peacock-suit', title: 'Midnight Rajwadi', occ: 'Festive', line: 'Pure cotton in ink blue with a sheer dupatta. Quietly regal.', a: .8,
    spots: [['kurta', 62, 26], ['dupatta', 30, 66], ['bottom', 56, 88]], detail: 'rajwadi-peacock-suit-3', pair: 'peacock-noor-ensemble' },
  { id: 'bridal-raag-laal-bridal-lehenga', title: 'Raag Laal, the Bride', occ: 'Wedding', line: 'Hand zardozi on raw silk, fitted to you at our boutique. By appointment.', a: .688,
    spots: [['blouse', 62, 34], ['dupatta', 30, 60], ['lehenga', 60, 80]], detail: null, pair: 'bridal-noor-e-gulab-bridal-lehenga' }
];
window.LOOK_OF = id => { const i = window.LOOKS.findIndex(l => l.id === id); return i < 0 ? null : Object.assign({ n: i + 1 }, window.LOOKS[i]); };
window.PIECE_COPY = (kind, p, label) => {
  const k = { kurta: ['The kurta', `${p.fabric} kurta with ${String(p.work || 'fine').toLowerCase()} work.`],
    bottom: ['The bottom', 'Matching bottom with an easy, elasticated waist.'],
    dupatta: ['The dupatta', 'Dupatta, about 90" × 36". Included in the set.'],
    blouse: ['The blouse', 'Blouse with an unstitched option, fitted at your session.'],
    lehenga: ['The lehenga', `${p.work} on ${String(p.fabric).toLowerCase()}.`] }[kind] || ['The piece', p.pieces];
  return [label || k[0], k[1]];
};
