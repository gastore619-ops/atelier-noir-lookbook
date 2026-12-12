import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import ItemThumb from './ItemThumb.jsx';
import { useBag } from '../store/bag.jsx';
import { money } from '../data/looks.js';
import { DRAWER } from '../lib/motion.js';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const Line = ({ children, strong }) => <div className={`flex items-baseline justify-between font-mono text-[11px] tracking-[0.18em] ${strong ? 'text-sm font-bold' : 'text-ink/70'}`}>{children}</div>;

export default function BagDrawer({ open, onClose }) {
  const bag = useBag();
  const [view, setView] = useState('bag'); // bag | checkout | done
  const [email, setEmail] = useState('');
  const [order, setOrder] = useState(null);

  useEffect(() => {
    if (open) return undefined;
    const t = setTimeout(() => { setView('bag'); setOrder(null); }, 450);
    return () => clearTimeout(t);
  }, [open]);

  const place = () => {
    setOrder({ no: `AN-${Math.floor(100000 + Math.random() * 900000)}`, total: bag.subtotal, email });
    bag.clear();
    setView('done');
  };

  const title = view === 'bag' ? `BAG (${bag.count})` : view === 'checkout' ? 'CHECKOUT' : 'CONFIRMED';

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div key="scrim" className="fixed inset-0 z-40 bg-ink/30 backdrop-blur-[2px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.aside
            key="panel" role="dialog" aria-label="Shopping bag" data-bag
            className="fixed inset-y-0 right-0 z-50 flex w-full flex-col border-l border-ink/10 bg-studio md:w-[440px]"
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={DRAWER}
          >
            <div className="flex shrink-0 items-center justify-between px-4 pb-3 pt-4">
              <div className="flex items-center gap-3">
                {view === 'checkout' && <button type="button" onClick={() => setView('bag')} aria-label="Back to bag" className="grid h-8 w-8 place-items-center rounded-full border border-ink/15">←</button>}
                <p data-bag-title className="font-mono text-[12px] font-bold tracking-[0.2em]">{title}</p>
              </div>
              <button type="button" onClick={onClose} aria-label="Close bag" data-close-bag className="grid h-9 w-9 place-items-center rounded-full border border-ink/15 text-lg leading-none">×</button>
            </div>

            {view === 'bag' && (
              <>
                <ul className="no-scrollbar relative flex-1 overflow-y-auto border-t border-ink/10">
                  <AnimatePresence initial={false} mode="popLayout">
                    {bag.lines.map((l) => (
                      <motion.li
                        key={l.key} layout data-line={l.key}
                        initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 60 }} transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                        className="flex gap-3 border-b border-ink/10 px-4 py-3"
                      >
                        <span className="h-20 w-16 shrink-0 overflow-hidden bg-[#e9e9e7]"><ItemThumb item={l.item} look={l.look} /></span>
                        <div className="flex min-w-0 flex-1 flex-col">
                          <p className="truncate text-[13px] font-semibold uppercase tracking-[0.06em]">{l.item.name}</p>
                          <p className="font-mono text-[10px] tracking-[0.16em] text-ink/50">{l.look.no}. {l.look.title} · SIZE {l.size}</p>
                          <div className="mt-auto flex items-center justify-between pt-2">
                            <div className="flex items-center rounded-full border border-ink/20 font-mono text-[12px]">
                              <button type="button" onClick={() => bag.changeQty(l.key, -1)} aria-label="Decrease quantity" data-dec={l.key} className="grid h-8 w-8 place-items-center">−</button>
                              <span data-qty={l.key} className="w-6 text-center">{l.qty}</span>
                              <button type="button" onClick={() => bag.changeQty(l.key, 1)} aria-label="Increase quantity" data-inc={l.key} className="grid h-8 w-8 place-items-center">+</button>
                            </div>
                            <div className="text-right">
                              <p className="font-mono text-[12px] font-medium">{money(l.item.price * l.qty)}</p>
                              <button type="button" onClick={() => bag.remove(l.key)} data-remove={l.key} className="font-mono text-[9px] tracking-[0.18em] text-ink/50 underline underline-offset-2">REMOVE</button>
                            </div>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                  {bag.lines.length === 0 && (
                    <li className="px-4 py-20 text-center font-mono text-[11px] tracking-[0.22em] text-ink/45">YOUR BAG IS EMPTY<br /><span className="text-ink/30">ADD A LOOK TO BEGIN</span></li>
                  )}
                </ul>
                <div className="shrink-0 space-y-2 border-t border-ink/10 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3">
                  <Line><span>SUBTOTAL</span><span data-subtotal>{money(bag.subtotal)}</span></Line>
                  <Line><span>SHIPPING</span><span>FREE</span></Line>
                  <button type="button" disabled={!bag.lines.length} onClick={() => setView('checkout')} data-checkout
                    className="h-12 w-full rounded-full bg-ink font-mono text-[12px] font-medium tracking-[0.18em] text-white transition-opacity disabled:opacity-25">CHECKOUT →</button>
                </div>
              </>
            )}

            {view === 'checkout' && (
              <>
                <div className="no-scrollbar flex-1 overflow-y-auto border-t border-ink/10 px-4 py-4">
                  <p className="mb-3 font-mono text-[10px] tracking-[0.22em] text-ink/50">ORDER SUMMARY</p>
                  <ul className="divide-y divide-ink/10 border-y border-ink/10">
                    {bag.lines.map((l) => (
                      <li key={l.key} className="flex items-center gap-3 py-2.5">
                        <span className="h-11 w-11 shrink-0 overflow-hidden rounded-full border border-ink/10"><ItemThumb item={l.item} look={l.look} /></span>
                        <div className="min-w-0 flex-1"><p className="truncate text-[12px] font-semibold uppercase tracking-[0.05em]">{l.item.name}</p><p className="font-mono text-[10px] tracking-[0.14em] text-ink/50">SIZE {l.size} · QTY {l.qty}</p></div>
                        <span className="font-mono text-[12px]">{money(l.item.price * l.qty)}</span>
                      </li>
                    ))}
                  </ul>
                  <label className="mt-5 block font-mono text-[10px] tracking-[0.22em] text-ink/50" htmlFor="email">EMAIL FOR CONFIRMATION</label>
                  <input id="email" type="email" inputMode="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@studio.com"
                    className="mt-2 h-12 w-full rounded-full border border-ink/20 bg-white/70 px-5 font-mono text-[13px] outline-none transition-colors focus:border-ink" />
                  <div className="mt-5 space-y-2">
                    <Line><span>SUBTOTAL</span><span>{money(bag.subtotal)}</span></Line>
                    <Line><span>SHIPPING</span><span>FREE</span></Line>
                    <div className="border-t border-ink/10 pt-2"><Line strong><span>TOTAL</span><span data-total-checkout>{money(bag.subtotal)}</span></Line></div>
                  </div>
                </div>
                <div className="shrink-0 border-t border-ink/10 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3">
                  <button type="button" disabled={!EMAIL.test(email)} onClick={place} data-place-order
                    className="h-12 w-full rounded-full bg-ink font-mono text-[12px] font-medium tracking-[0.18em] text-white transition-opacity disabled:opacity-25">PLACE ORDER · {money(bag.subtotal)}</button>
                  <p className="mt-2 text-center font-mono text-[9px] tracking-[0.16em] text-ink/40">DEMO CHECKOUT — NO PAYMENT IS TAKEN</p>
                </div>
              </>
            )}

            {view === 'done' && order && (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center" data-order-done>
                <motion.div initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 300, damping: 18 }} className="grid h-20 w-20 place-items-center rounded-full bg-ink text-white">
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10" /></svg>
                </motion.div>
                <p className="mt-6 text-lg font-bold uppercase tracking-[0.2em]">ORDER CONFIRMED</p>
                <p className="mt-2 font-mono text-[11px] tracking-[0.18em] text-ink/60">{order.no} · {money(order.total)}</p>
                <p className="mt-1 font-mono text-[10px] tracking-[0.14em] text-ink/40">RECEIPT SENT TO {order.email.toUpperCase()}</p>
                <button type="button" onClick={onClose} className="mt-8 h-12 rounded-full border border-ink px-8 font-mono text-[11px] font-medium tracking-[0.2em]">CONTINUE LOOKING</button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
