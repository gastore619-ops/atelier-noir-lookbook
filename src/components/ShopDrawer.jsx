import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import LookArt from './LookArt.jsx';
import ItemThumb from './ItemThumb.jsx';
import { useBag } from '../store/bag.jsx';
import { defaultSize, lookTotal, money } from '../data/looks.js';
import { useMediaQuery } from '../lib/hooks.js';
import { DRAWER } from '../lib/motion.js';

const pad = (n) => String(n).padStart(2, '0');

function Row({ item, index, look, selected, open, size, onToggle, onSize, onAdd }) {
  const inBag = useBag().hasItem(item.id);
  return (
    <li id={`row-${item.id}`} data-row={item.id} className={`border-t border-ink/10 px-4 py-3 transition-colors duration-300 ${selected ? 'bg-white/70' : ''}`}>
      <div className="flex items-center gap-3">
        <span className="w-5 font-mono text-[11px] text-ink/45">{pad(index + 1)}</span>
        <span className="h-12 w-12 shrink-0 overflow-hidden rounded-full border border-ink/10"><ItemThumb item={item} look={look} /></span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-semibold uppercase tracking-[0.06em]">{item.name}</p>
          <p className="font-mono text-[10px] tracking-[0.16em] text-ink/50">{item.category} · {money(item.price)}</p>
        </div>
        <button
          type="button" onClick={onToggle} aria-expanded={open} data-add={item.id}
          className={`h-8 shrink-0 rounded-full px-4 font-mono text-[10px] font-medium tracking-[0.16em] transition-colors ${inBag ? 'border border-ink text-ink' : 'bg-ink text-white'}`}
        >
          {inBag ? 'IN BAG' : 'ADD'}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
            <div className="pt-3 pl-8">
              <p className="mb-2 font-mono text-[10px] tracking-[0.2em] text-ink/50">SELECT SIZE</p>
              <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={`Size for ${item.name}`}>
                {item.sizes.map((s) => (
                  <button
                    key={s} type="button" role="radio" aria-checked={size === s} data-size={s} onClick={() => onSize(s)}
                    className={`h-9 min-w-[2.6rem] rounded-full border px-3 font-mono text-[11px] transition-colors ${size === s ? 'border-ink bg-ink text-white' : 'border-ink/20 hover:border-ink'}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <button
                type="button" disabled={!size} onClick={onAdd} data-add-to-bag={item.id}
                className="mt-3 h-11 w-full rounded-full bg-ink font-mono text-[11px] font-medium tracking-[0.18em] text-white transition-opacity disabled:opacity-30"
              >
                {size ? 'ADD TO BAG' : 'SELECT A SIZE'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export default function ShopDrawer({ open, look, focusIndex, onClose }) {
  const bag = useBag();
  const desktop = useMediaQuery('(min-width: 768px)');
  const [sizes, setSizes] = useState({});
  const [expanded, setExpanded] = useState(null);
  const [flash, setFlash] = useState(null);

  // reset every time the drawer opens (or the look / focused piece changes)
  useEffect(() => {
    if (!open) return;
    setSizes({});
    setFlash(null);
    setExpanded(focusIndex != null ? look.items[focusIndex].id : null);
  }, [open, look.id, focusIndex]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!open || !expanded) return;
    const t = setTimeout(() => document.getElementById(`row-${expanded}`)?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
    return () => clearTimeout(t);
  }, [expanded, open]);

  const total = lookTotal(look);
  const complete = bag.hasLook(look);
  const addFull = () => look.items.filter((i) => !bag.hasItem(i.id)).forEach((i) => bag.add(i.id, sizes[i.id] || defaultSize(i.sizes)));

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div key="scrim" className="fixed inset-0 z-40 bg-ink/30 backdrop-blur-[2px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.aside
            key="panel" role="dialog" aria-label={`Shop the look ${look.no}`} data-shop
            className="fixed bottom-0 left-0 right-0 z-50 flex h-[92svh] flex-col rounded-t-2xl border border-ink/10 bg-studio md:inset-y-0 md:left-auto md:h-auto md:w-[480px] md:rounded-none md:rounded-l-none"
            initial={desktop ? { x: '100%' } : { y: '100%' }} animate={{ x: 0, y: 0 }} exit={desktop ? { x: '100%' } : { y: '100%' }} transition={DRAWER}
          >
            <div className="flex shrink-0 items-center justify-between px-4 pb-2 pt-4">
              <p data-shop-title className="text-sm font-bold uppercase tracking-[0.18em]">{look.no}. {look.title}</p>
              <button type="button" onClick={onClose} aria-label="Close" data-close-shop className="grid h-9 w-9 place-items-center rounded-full border border-ink/15 text-lg leading-none">×</button>
            </div>

            <div className="no-scrollbar flex-1 overflow-y-auto">
              <div className="relative mx-auto aspect-[3/4] w-[min(86%,calc(46svh*0.75))] overflow-hidden bg-[#e9e9e7]" style={{ borderRadius: 2 }}>
                <LookArt look={look} />
                {look.items.map((item, i) => {
                  const on = expanded === item.id;
                  return (
                    <button
                      key={item.id} type="button" data-hotspot={i} aria-label={`Piece ${pad(i + 1)}: ${item.name}`} aria-pressed={on}
                      onClick={() => { setExpanded(item.id); setFlash(item.id); }}
                      className="absolute grid h-9 w-9 place-items-center rounded-full"
                      style={{ left: `${item.hotspot.x}%`, top: `${item.hotspot.y}%`, transform: 'translate(-50%, -50%)' }}
                    >
                      {!on && <span className="hotspot-ring absolute inset-1 rounded-full bg-white/70" />}
                      <span className={`relative grid h-7 w-7 place-items-center rounded-full font-mono text-[10px] font-bold shadow transition-colors ${on ? 'bg-ink text-white' : 'bg-white text-ink'}`}>{pad(i + 1)}</span>
                    </button>
                  );
                })}
              </div>

              <ul className="mt-4 pb-4">
                {look.items.map((item, i) => (
                  <Row
                    key={item.id} item={item} index={i} look={look} selected={flash === item.id} open={expanded === item.id} size={sizes[item.id]}
                    onToggle={() => { setExpanded(expanded === item.id ? null : item.id); setFlash(item.id); }}
                    onSize={(s) => setSizes((z) => ({ ...z, [item.id]: s }))}
                    onAdd={() => { bag.add(item.id, sizes[item.id]); setExpanded(null); }}
                  />
                ))}
                <li className="border-t border-ink/10" />
              </ul>
            </div>

            <div className="shrink-0 border-t border-ink/10 bg-studio px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3">
              <div className="mb-2 flex items-baseline justify-between font-mono text-[11px] tracking-[0.2em]">
                <span>TOTAL</span><span data-total className="text-base font-bold tracking-normal">{money(total)}</span>
              </div>
              <button
                type="button" onClick={addFull} disabled={complete} data-add-full
                className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-ink font-mono text-[12px] font-medium tracking-[0.16em] text-white transition-colors disabled:bg-ink/10 disabled:text-ink/70"
              >
                {complete ? (
                  <><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10" /></svg>FULL LOOK IN YOUR BAG</>
                ) : 'ADD FULL LOOK TO BAG →'}
              </button>
              {!complete && <p className="mt-2 text-center font-mono text-[9px] tracking-[0.16em] text-ink/40">PIECES WITHOUT A SELECTED SIZE ARE ADDED IN M / 42</p>}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
