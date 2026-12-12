import { useRef } from 'react';
import { motion } from 'framer-motion';
import LookArt from './LookArt.jsx';
import { useElementSize } from '../lib/hooks.js';
import { ASPECT, LAYOUT } from '../lib/motion.js';

export default function GridView({ looks, active, onPick }) {
  const ref = useRef(null);
  const { w, h } = useElementSize(ref);
  const small = w < 640;
  const padX = small ? 46 : 84, gap = small ? 10 : 28, labelH = small ? 32 : 36, padY = 8;
  const cellW = (w - 2 * padX - 2 * gap) / 3;
  const rowH = (h - 2 * padY - 2 * gap) / 3;
  const imgH = Math.max(0, Math.min(rowH - labelH, cellW / ASPECT));
  const imgW = imgH * ASPECT;

  return (
    <div ref={ref} className="absolute inset-0">
      {w > 0 && (
        <div data-grid className="absolute inset-0 grid grid-cols-3 content-start" style={{ padding: `${padY}px ${padX}px`, columnGap: gap, rowGap: gap }}>
          {looks.map((look, i) => (
            <button
              key={look.id} type="button" data-cell={i} onClick={() => onPick(i)} aria-label={`Open look ${look.no}: ${look.title}`} aria-current={i === active}
              className="flex flex-col items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-ink" style={{ height: rowH }}
            >
              <div className="flex w-full justify-center">
                <motion.div
                  layoutId={`holder-${look.id}`} transition={LAYOUT}
                  className="relative overflow-hidden bg-[#e9e9e7] shadow-[0_0_0_1px_rgba(10,10,10,0.08)]"
                  style={{ width: imgW, height: imgH, borderRadius: 2 }}
                >
                  <LookArt look={look} />
                </motion.div>
              </div>
              <motion.div
                className="mt-2 flex flex-col items-center font-mono text-[9px] leading-tight tracking-[0.12em] md:flex-row md:gap-2 md:text-[11px]"
                style={{ height: labelH - 8 }}
                initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.03, duration: 0.3 }}
              >
                <span className={i === active ? 'font-bold' : 'text-ink/50'}>{look.no}</span>
                <span className="font-medium uppercase">{look.title}</span>
              </motion.div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
