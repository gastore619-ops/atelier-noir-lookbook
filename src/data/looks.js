// ─────────────────────────────────────────────────────────────────────────────
//  Mock catalogue — 9 looks × 3 shoppable pieces.
//  Imagery is generated as vector "studio shots" (see LookArt.jsx) so the app runs
//  with zero network requests and can never show a broken image.
//  To use real photography: add  image: '/looks/01.jpg'  to a look (hotspots stay as-is).
// ─────────────────────────────────────────────────────────────────────────────
export const BRAND = 'ATELIER NOIR';
export const SEASON = 'FW/25';
export const CURRENCY = '$';
export const money = (n) => `${CURRENCY}${n.toLocaleString('en-US')}`;

const CLOTHES = ['S', 'M', 'L', 'XL'];
const SHOES = ['40', '41', '42', '43', '44', '45'];
const ONE = ['ONE SIZE'];
export const defaultSize = (sizes) => (sizes.includes('M') ? 'M' : sizes.includes('42') ? '42' : sizes[0]);

const SPOTS = { top: { x: 50, y: 34 }, bottom: { x: 50, y: 62 }, shoe: { x: 50, y: 92 }, bag: { x: 66, y: 49 } };
const piece = (look, n, kind, name, price) => ({
  id: `${look}-${n}`,
  kind, // top | bottom | shoe | bag
  name,
  category: { top: 'TOP', bottom: 'BOTTOM', shoe: 'FOOTWEAR', bag: 'ACCESSORY' }[kind],
  price,
  sizes: kind === 'shoe' ? SHOES : kind === 'bag' ? ONE : CLOTHES,
  hotspot: SPOTS[kind],
});

const make = (no, title, art, [top, bottom, third]) => {
  const id = `look-${no}`;
  return {
    id, no, title, art,
    items: [piece(no, 1, 'top', ...top), piece(no, 2, 'bottom', ...bottom), piece(no, 3, third[0], ...third.slice(1))],
  };
};

export const LOOKS = [
  make('01', 'DO NOT DISTURB',
    { skin: '#d9ad8f', hair: '#1c1a19', hairStyle: 'short', bg: ['#e6e3df', '#c9c5bf'],
      top: { color: '#3a3d44', type: 'sweater', detail: 'cable', fit: 'boxy' }, bottom: { color: '#1f2023', type: 'straight', detail: 'pleat' }, shoes: { color: '#2a1d17', type: 'loafer' } },
    [['CABLE KNIT SWEATER', 240], ['PLEATED WOOL TROUSER', 280], ['shoe', 'LEATHER DERBY', 420]]),
  make('02', 'SHUFFLE',
    { skin: '#8d5a3e', hair: '#0f0d0c', hairStyle: 'buzz', bg: ['#e9e8e4', '#d1cfc8'],
      top: { color: '#e8e4da', type: 'shirt', detail: 'collar', fit: 'boxy', accent: '#c9c3b2' }, bottom: { color: '#5d7391', type: 'wide', detail: 'none' }, shoes: { color: '#f2f2f0', type: 'sneaker' } },
    [['BOXY OXFORD SHIRT', 160], ['WASHED DENIM WIDE', 220], ['shoe', 'CHUNKY RUNNER', 310]]),
  make('03', 'OFF GRID',
    { skin: '#e3bfa3', hair: '#4a3426', hairStyle: 'bun', bg: ['#dfe1dc', '#bcc0b6'],
      top: { color: '#5a6350', type: 'vest', detail: 'padded', fit: 'boxy', sleeve: '#2e2f2b' }, bottom: { color: '#3d3f37', type: 'tapered', detail: 'cargo' }, shoes: { color: '#47382c', type: 'boot' }, bag: { color: '#2b2c28' } },
    [['PADDED UTILITY VEST', 390], ['CARGO TECH PANT', 260], ['bag', 'FIELD SLING BAG', 190]]),
  make('04', 'AFTER HOURS',
    { skin: '#b98262', hair: '#1a1210', hairStyle: 'long', bg: ['#dcdadb', '#b9b6ba'],
      top: { color: '#15161a', type: 'jacket', detail: 'zip', fit: 'slim' }, bottom: { color: '#26262b', type: 'straight', detail: 'none' }, shoes: { color: '#0d0d0f', type: 'boot' } },
    [['SATIN BOMBER', 480], ['SLIM LEATHER TROUSER', 540], ['shoe', 'CHELSEA BOOT', 460]]),
  make('05', 'SOFT SIGNAL',
    { skin: '#efcdb3', hair: '#8a6a45', hairStyle: 'long', bg: ['#ece8e2', '#d6cfc4'],
      top: { color: '#cdbfae', type: 'sweater', detail: 'stripe', fit: 'boxy', accent: '#efe7da' }, bottom: { color: '#e4dccd', type: 'wide', detail: 'pleat' }, shoes: { color: '#a27c58', type: 'loafer' } },
    [['MOHAIR CARDIGAN', 340], ['RELAXED LINEN PANT', 210], ['shoe', 'SUEDE LOAFER', 330]]),
  make('06', 'LOW BATTERY',
    { skin: '#a56f4f', hair: '#120f0e', hairStyle: 'short', bg: ['#e2e4e8', '#c2c6ce'],
      top: { color: '#8a8f99', type: 'hoodie', detail: 'hood', fit: 'boxy' }, bottom: { color: '#2a2d35', type: 'tapered', detail: 'none' }, shoes: { color: '#e9e9e7', type: 'sneaker' }, bag: { color: '#d4501f' } },
    [['OVERSIZED HOODIE', 190], ['JERSEY TRACK PANT', 170], ['bag', 'CROSSBODY POUCH', 120]]),
  make('07', 'NIGHT SHIFT',
    { skin: '#c99677', hair: '#16110f', hairStyle: 'short', bg: ['#d8dbe0', '#aeb4bf'],
      top: { color: '#1d2c4a', type: 'jacket', detail: 'zip', fit: 'boxy' }, bottom: { color: '#2f3b2a', type: 'tapered', detail: 'cargo' }, shoes: { color: '#1c1c1c', type: 'boot' } },
    [['TECH SHELL JACKET', 520], ['TAPERED UTILITY PANT', 280], ['shoe', 'LUG SOLE BOOT', 380]]),
  make('08', 'STATIC',
    { skin: '#f0cfb5', hair: '#2b1d15', hairStyle: 'bun', bg: ['#ebe9e3', '#cfccc2'],
      top: { color: '#f1efe8', type: 'polo', detail: 'stripe', fit: 'slim', accent: '#1f3a8a', sleeve: '#f1efe8' }, bottom: { color: '#272a30', type: 'short', detail: 'pleat' }, shoes: { color: '#f7f7f5', type: 'sneaker' } },
    [['STRIPED KNIT POLO', 210], ['PLEATED SHORT', 150], ['shoe', 'LOW COURT SNEAKER', 240]]),
  make('09', 'FULL BLEED',
    { skin: '#7a4a33', hair: '#0c0a09', hairStyle: 'buzz', bg: ['#dedcda', '#b4b1ad'],
      top: { color: '#1b1b1d', type: 'blazer', detail: 'lapel', fit: 'slim', accent: '#e9e6df' }, bottom: { color: '#1b1b1d', type: 'straight', detail: 'pleat' }, shoes: { color: '#101010', type: 'loafer' } },
    [['DOUBLE-BREASTED BLAZER', 690], ['STRAIGHT SUIT TROUSER', 390], ['shoe', 'PATENT LOAFER', 410]]),
];

export const ITEM_INDEX = Object.fromEntries(
  LOOKS.flatMap((look) => look.items.map((item) => [item.id, { item, look }])),
);
export const lookTotal = (look) => look.items.reduce((s, i) => s + i.price, 0);
