# ATELIER NOIR® — 3D Ring & Grid Lookbook

Mobile-first luxury lookbook / shop built with **React 18 + Tailwind CSS 3 + Framer Motion 11** (Vite).

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production bundle in dist/
```

## What's inside
| Area | File |
|---|---|
| Brand, 9 looks × 3 shoppable pieces, prices, sizes | `src/data/looks.js` |
| 3D RING carousel (drag / swipe / click / arrow keys, spring snap, depth blur) | `src/components/RingView.jsx` |
| RING HUD: piece bubbles, `01 / 09`, ambience toggle, title, `+` | `src/components/RingHUD.jsx` |
| GRID 3×3 (shared `layoutId` morph with the ring) | `src/components/GridView.jsx` |
| Shop the Look: hotspots, ADD → size → ADD TO BAG, sticky TOTAL + full-look CTA | `src/components/ShopDrawer.jsx` |
| Bag slide-over: qty +/−, remove, checkout summary, demo order | `src/components/BagDrawer.jsx` |
| Header (live time · wordmark · `BAG (n)`), `INDEX` pill, `RING / GRID` pill | `Header.jsx`, `SideToggles.jsx`, `IndexOverlay.jsx` |
| Bag state (reducer + localStorage) | `src/store/bag.jsx` |

## How the ring stays at 60fps
One continuous `MotionValue` (`pos`) drives everything. Each tile derives `x / y / scale / rotateY / blur / opacity / zIndex`
from it with `useTransform`, so dragging never re-renders React. Release → `animate(pos, nearestIndex, spring + velocity)`.
Tuning knobs are at the top of `RingView.jsx` (arc radius, scale falloff, rotateY, blur steps) and `src/lib/motion.js` (springs).

## Imagery
Looks are rendered as vector studio shots (`LookArt.jsx`) so the app runs with no network requests and can't show a broken image.
To use real photos: add `image: '/looks/01.jpg'` to a look in `looks.js` (portrait 2:3). Hotspot positions are `%` values per piece (`SPOTS` in `looks.js`).

## Customising
`BRAND`, `SEASON`, `CURRENCY` are exported from `src/data/looks.js`. Sizes: clothes `S–XL`, shoes `40–45`, accessories `ONE SIZE`.
"Add full look" adds only the pieces not already in the bag, using the chosen size, or `M` / `42` by default.
