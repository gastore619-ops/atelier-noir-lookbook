import { motion } from 'framer-motion';

const pill = 'fixed top-1/2 z-30 -translate-y-1/2 border border-ink/15 bg-white/70 backdrop-blur-md';

export default function SideToggles({ mode, setMode, onIndex }) {
  return (
    <>
      <button
        type="button"
        onClick={onIndex}
        aria-label="Open index of all looks"
        className={`${pill} left-2 rotate-180 rounded-full px-2.5 py-4 font-mono text-[10px] font-medium tracking-[0.24em] [writing-mode:vertical-rl] transition-colors hover:bg-white md:left-4`}
      >
        INDEX
      </button>

      <div role="group" aria-label="View mode" className={`${pill} right-2 flex flex-col rounded-full p-1 md:right-4`}>
        {['ring', 'grid'].map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            aria-pressed={mode === m}
            className="relative rounded-full px-2 py-3.5 font-mono text-[10px] font-medium tracking-[0.22em] [writing-mode:vertical-rl]"
          >
            {mode === m && (
              <motion.span layoutId="mode-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
            )}
            <span className={`relative transition-colors duration-200 ${mode === m ? 'text-white' : 'text-ink/55'}`}>{m.toUpperCase()}</span>
          </button>
        ))}
      </div>
    </>
  );
}
