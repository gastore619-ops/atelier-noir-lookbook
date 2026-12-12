import { AnimatePresence, motion } from 'framer-motion';
import { BRAND, SEASON } from '../data/looks.js';
import { useClock } from '../lib/hooks.js';

export default function Header({ count, onBag }) {
  const time = useClock();
  return (
    <header className="relative z-30 flex h-14 shrink-0 items-center justify-between px-4 md:px-8">
      <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.18em]">
        <span className="blink h-1.5 w-1.5 rounded-full bg-ink" aria-hidden="true" />
        <span>LIVE {time}</span>
        <span className="hidden text-ink/40 sm:inline">· {SEASON} LOOKBOOK</span>
      </div>

      <h1 className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-[15px] font-bold uppercase tracking-[0.24em] md:text-xl">
        {BRAND}<sup className="ml-0.5 align-super text-[9px]">®</sup>
      </h1>

      <button
        type="button"
        onClick={onBag}
        aria-label={`Open shopping bag, ${count} item${count === 1 ? '' : 's'}`}
        className="flex h-9 items-center rounded-full bg-ink px-4 font-mono text-[11px] font-medium tracking-[0.14em] text-white transition-transform duration-200 active:scale-95"
      >
        BAG&nbsp;(
        <span className="relative inline-flex min-w-[1ch] justify-center overflow-hidden">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span key={count} initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '-100%' }} transition={{ duration: 0.25 }} className="inline-block">
              {count}
            </motion.span>
          </AnimatePresence>
        </span>
        )
      </button>
    </header>
  );
}
