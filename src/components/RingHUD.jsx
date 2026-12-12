import { AnimatePresence, motion } from 'framer-motion';
import ItemThumb from './ItemThumb.jsx';

const SpeakerIcon = ({ on }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 9v6h4l5 4V5L8 9H4Z" />
    {on ? (<><path d="M16.5 8.5a5 5 0 0 1 0 7" /><path d="M19 6a8.5 8.5 0 0 1 0 12" /></>) : <path d="m17 9 5 6m0-6-5 6" />}
  </svg>
);

export default function RingHUD({ look, index, n, onOpen, onItem, audioOn, onAudio }) {
  const pad = (v) => String(v).padStart(2, '0');
  return (
    <motion.div
      className="pointer-events-none absolute inset-x-0 bottom-0 z-20"
      initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 18 }} transition={{ duration: 0.35 }}
    >
      {/* pieces that make up the active look */}
      <div className="pointer-events-auto absolute inset-x-0 bottom-[92px] flex justify-center gap-3 md:bottom-7" aria-label="Pieces in this look">
        {look.items.map((item, i) => (
          <motion.button
            key={item.id} type="button" onClick={() => onItem(i)} title={`${item.name} — ${item.category}`} aria-label={`View ${item.name}`}
            className="h-14 w-14 overflow-hidden rounded-full border border-ink/15 bg-white shadow-[0_10px_24px_-14px_rgba(10,10,10,0.5)] md:h-[60px] md:w-[60px]"
            whileTap={{ scale: 0.92 }} whileHover={{ y: -3 }} transition={{ type: 'spring', stiffness: 400, damping: 22 }}
          >
            <ItemThumb item={item} look={look} />
          </motion.button>
        ))}
      </div>

      <div className="flex items-end justify-between px-4 pb-[max(1rem,env(safe-area-inset-bottom))] md:px-8 md:pb-7">
        <div className="pointer-events-auto min-w-0">
          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.18em]">
            <span data-counter>{pad(index + 1)} / {pad(n)}</span>
            <button type="button" onClick={onAudio} aria-pressed={audioOn} aria-label={audioOn ? 'Mute ambience' : 'Play ambience'}
              className={`grid h-7 w-7 place-items-center rounded-full border transition-colors ${audioOn ? 'border-ink bg-ink text-white' : 'border-ink/20 text-ink/70'}`}>
              <SpeakerIcon on={audioOn} />
            </button>
          </div>
          <div className="relative mt-1 h-6 overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p key={look.id} data-look-title className="whitespace-nowrap text-[13px] font-semibold uppercase tracking-[0.16em] md:text-base"
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.22 }}>
                {look.no}. {look.title}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        <motion.button
          type="button" onClick={onOpen} aria-label={`Shop look ${look.no}`}
          className="pointer-events-auto grid h-16 w-16 shrink-0 place-items-center rounded-full bg-ink text-white shadow-[0_18px_30px_-14px_rgba(10,10,10,0.7)] md:h-[72px] md:w-[72px]"
          whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.9 }} transition={{ type: 'spring', stiffness: 420, damping: 20 }}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="M12 4v16M4 12h16" /></svg>
        </motion.button>
      </div>
    </motion.div>
  );
}
