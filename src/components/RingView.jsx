import { useMemo, useRef } from 'react';
import { animate, motion, useTransform } from 'framer-motion';
import LookArt from './LookArt.jsx';
import { useElementSize } from '../lib/hooks.js';
import { clamp, wrapDelta } from '../lib/utils.js';
import { ASPECT, LAYOUT, SPRING_RING } from '../lib/motion.js';

/** One model on the 3D ring. Every visual property is derived from the single
 *  continuous `pos` MotionValue, so dragging never triggers a React re-render. */
function Tile({ look, index, n, pos, geo, isActive, onTap }) {
  const d = useTransform(pos, (p) => wrapDelta(index - p, n));
  const x = useTransform(d, (v) => Math.sin(clamp(v, -3, 3) * 0.5) * geo.radius);
  const y = useTransform(d, (v) => -Math.pow(Math.abs(clamp(v, -3, 3)), 1.35) * geo.itemH * 0.035);
  const scale = useTransform(d, (v) => 1 / (1 + 0.27 * Math.abs(v)));
  const rotateY = useTransform(d, (v) => clamp(v, -3, 3) * 14);
  // depth-of-field: sharp in focus → blur(4px) next to it → blur(8px+) further back
  const filter = useTransform(d, (v) => {
    const a = Math.abs(v);
    if (a < 0.04) return 'none';
    const px = a <= 1 ? a * 4 : Math.min(10, 4 + (a - 1) * 4);
    return `blur(${px.toFixed(2)}px)`;
  });
  const opacity = useTransform(d, (v) => { const a = Math.abs(v); return a <= 2.2 ? 1 : clamp(1 - (a - 2.2) * 1.25, 0, 1); });
  const zIndex = useTransform(d, (v) => 100 - Math.round(Math.abs(v) * 10));
  const visibility = useTransform(d, (v) => (Math.abs(v) > 3.2 ? 'hidden' : 'visible'));
  const pointerEvents = useTransform(d, (v) => (Math.abs(v) > 2.6 ? 'none' : 'auto'));

  return (
    <motion.button
      type="button"
      data-tile={index}
      aria-label={`Look ${look.no}: ${look.title}${isActive ? ' — open to shop' : ''}`}
      tabIndex={isActive ? 0 : -1}
      onClick={onTap}
      className="absolute left-1/2 top-1/2 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ink"
      style={{
        width: geo.itemW, height: geo.itemH, marginLeft: -geo.itemW / 2, marginTop: -geo.itemH / 2,
        x, y, scale, rotateY, filter, opacity, zIndex, visibility, pointerEvents,
        willChange: 'transform, filter', originX: 0.5, originY: 0.6,
      }}
    >
      <motion.div
        layoutId={`holder-${look.id}`}
        transition={LAYOUT}
        className="absolute inset-0 overflow-hidden bg-[#e9e9e7] shadow-[0_0_0_1px_rgba(10,10,10,0.08),0_34px_60px_-34px_rgba(10,10,10,0.4)]"
        style={{ borderRadius: 2 }}
      >
        <LookArt look={look} />
      </motion.div>
    </motion.button>
  );
}

export default function RingView({ looks, pos, active, goTo, animRef, onOpen, hudH }) {
  const ref = useRef(null);
  const { w, h } = useElementSize(ref);
  const n = looks.length;
  const dragged = useRef(0);

  const geo = useMemo(() => {
    if (!w || !h) return null;
    const stageH = Math.max(120, h - hudH);
    // narrower focus model on phones so the neighbouring looks peek out enough to tap / swipe
    let itemW = Math.min(Math.min(stageH * 0.94, 900) * ASPECT, w * (w < 640 ? 0.68 : 0.74));
    const itemH = itemW / ASPECT;
    itemW = itemH * ASPECT;
    return { stageH, itemW, itemH, radius: Math.min(w * 0.62, itemW * 1.9), spacing: Math.max(150, Math.min(w * 0.5, 340)) };
  }, [w, h, hudH]);

  const settle = (target, velocity = 0) => {
    animRef.current?.stop();
    animRef.current = animate(pos, target, { ...SPRING_RING, velocity });
  };

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      {geo && (
        <motion.div
          data-stage
          className="absolute inset-x-0 top-0 touch-pan-y select-none"
          style={{ height: geo.stageH, perspective: 1400 }}
          onPointerDown={() => { dragged.current = 0; }}
          onPanStart={() => { dragged.current = 0; animRef.current?.stop(); }}
          onPan={(_, info) => { dragged.current += Math.abs(info.delta.x); pos.set(pos.get() - info.delta.x / geo.spacing); }}
          onPanEnd={(_, info) => {
            const v = -info.velocity.x / geo.spacing; // looks / second
            settle(Math.round(pos.get() + clamp(v * 0.22, -2, 2)), v);
          }}
        >
          <p className="pointer-events-none absolute left-1/2 top-1 -translate-x-1/2 whitespace-nowrap font-mono text-[9px] tracking-[0.3em] text-ink/40">DRAG · SWIPE · TAP</p>
          <div
            className="pointer-events-none absolute left-1/2 rounded-[50%] border border-ink/10"
            style={{ width: geo.radius * 2.7, height: geo.itemH * 0.34, top: '50%', marginTop: geo.itemH * 0.26, transform: 'translateX(-50%)' }}
          />
          {looks.map((look, i) => (
            <Tile
              key={look.id} look={look} index={i} n={n} pos={pos} geo={geo} isActive={i === active}
              onTap={() => { if (dragged.current > 6) return; if (i === active) onOpen(); else goTo(i); }}
            />
          ))}
        </motion.div>
      )}
    </div>
  );
}
