import { AnimatePresence, motion } from 'framer-motion';
import LookArt from './LookArt.jsx';
import { DRAWER } from '../lib/motion.js';

export default function IndexOverlay({ open, looks, active, onPick, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div key="scrim" className="fixed inset-0 z-40 bg-ink/25 backdrop-blur-[2px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.aside
            key="panel" role="dialog" aria-label="Index of looks"
            className="fixed inset-y-0 left-0 z-50 flex w-[min(86vw,380px)] flex-col border-r border-ink/10 bg-studio"
            initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={DRAWER}
          >
            <div className="flex items-center justify-between px-5 pb-3 pt-5 font-mono text-[11px] tracking-[0.2em]">
              <span>INDEX — {String(looks.length).padStart(2, '0')} LOOKS</span>
              <button type="button" onClick={onClose} aria-label="Close index" className="grid h-9 w-9 place-items-center rounded-full border border-ink/15 text-base leading-none">×</button>
            </div>
            <ul className="no-scrollbar flex-1 overflow-y-auto px-2 pb-6">
              {looks.map((look, i) => (
                <li key={look.id}>
                  <button
                    type="button" onClick={() => onPick(i)} aria-current={i === active}
                    className={`group flex w-full items-center gap-4 border-t border-ink/10 px-3 py-2.5 text-left transition-colors hover:bg-white/70 ${i === active ? 'bg-white/80' : ''}`}
                  >
                    <span className="font-mono text-[11px] text-ink/45">{look.no}</span>
                    <span className="h-14 w-[37px] shrink-0 overflow-hidden bg-[#e9e9e7]"><LookArt look={look} /></span>
                    <span className="flex-1 text-[13px] font-semibold uppercase tracking-[0.14em]">{look.title}</span>
                    <span className={`h-1.5 w-1.5 rounded-full ${i === active ? 'bg-ink' : 'bg-transparent'}`} />
                  </button>
                </li>
              ))}
            </ul>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
