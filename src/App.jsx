import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, LayoutGroup, animate, useMotionValue, useMotionValueEvent } from 'framer-motion';
import { LOOKS } from './data/looks.js';
import { BagProvider, useBag } from './store/bag.jsx';
import { useAmbience, useMediaQuery } from './lib/hooks.js';
import { mod, wrapDelta } from './lib/utils.js';
import { SPRING_RING } from './lib/motion.js';
import Header from './components/Header.jsx';
import SideToggles from './components/SideToggles.jsx';
import IndexOverlay from './components/IndexOverlay.jsx';
import RingView from './components/RingView.jsx';
import RingHUD from './components/RingHUD.jsx';
import GridView from './components/GridView.jsx';
import ShopDrawer from './components/ShopDrawer.jsx';
import BagDrawer from './components/BagDrawer.jsx';

const N = LOOKS.length;

function Lookbook() {
  const bag = useBag();
  const desktop = useMediaQuery('(min-width: 768px)');
  const pos = useMotionValue(0);          // continuous ring position (float index)
  const animRef = useRef(null);
  const [active, setActive] = useState(0);
  const [mode, setMode] = useState('ring'); // 'ring' | 'grid'
  const [shop, setShop] = useState({ open: false, focus: null });
  const [bagOpen, setBagOpen] = useState(false);
  const [indexOpen, setIndexOpen] = useState(false);
  const [audioOn, toggleAudio] = useAmbience();

  useMotionValueEvent(pos, 'change', (v) => setActive(mod(Math.round(v), N)));

  /** Rotate the ring to look `i` along the shortest arc (spring physics). */
  const goTo = useCallback((i, instant = false) => {
    animRef.current?.stop();
    const target = pos.get() + wrapDelta(i - pos.get(), N);
    if (instant) pos.set(target);
    else animRef.current = animate(pos, target, SPRING_RING);
  }, [pos]);

  const openShop = useCallback((focus = null) => setShop({ open: true, focus }), []);
  const closeShop = useCallback(() => setShop((s) => ({ ...s, open: false })), []);
  const switchMode = (m) => { if (m !== mode) { closeShop(); setMode(m); } };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (shop.open) closeShop(); else if (bagOpen) setBagOpen(false); else if (indexOpen) setIndexOpen(false);
        return;
      }
      if (mode !== 'ring' || shop.open || bagOpen || indexOpen) return;
      if (e.key === 'ArrowRight') goTo(active + 1);
      if (e.key === 'ArrowLeft') goTo(active - 1);
      if (e.key === 'Enter' && document.activeElement === document.body) openShop();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mode, shop.open, bagOpen, indexOpen, active, goTo, openShop, closeShop]);

  const look = LOOKS[active];

  return (
    <LayoutGroup>
      <div className="grain relative flex h-[100svh] w-full flex-col overflow-hidden bg-studio pt-[env(safe-area-inset-top)] text-ink">
        <Header count={bag.count} onBag={() => setBagOpen(true)} />

        <main className="relative min-h-0 flex-1">
          {mode === 'ring' ? (
            <RingView looks={LOOKS} pos={pos} active={active} goTo={goTo} animRef={animRef} onOpen={() => openShop()} hudH={desktop ? 128 : 176} />
          ) : (
            <GridView looks={LOOKS} active={active} onPick={(i) => { goTo(i, true); setMode('ring'); }} />
          )}
          <AnimatePresence>
            {mode === 'ring' && (
              <RingHUD key="hud" look={look} index={active} n={N} onOpen={() => openShop()} onItem={(i) => openShop(i)} audioOn={audioOn} onAudio={toggleAudio} />
            )}
          </AnimatePresence>
        </main>

        <SideToggles mode={mode} setMode={switchMode} onIndex={() => setIndexOpen(true)} />
        <IndexOverlay open={indexOpen} looks={LOOKS} active={active} onClose={() => setIndexOpen(false)}
          onPick={(i) => { goTo(i, true); setMode('ring'); setIndexOpen(false); }} />
        <ShopDrawer open={shop.open} look={look} focusIndex={shop.focus} onClose={closeShop} />
        <BagDrawer open={bagOpen} onClose={() => setBagOpen(false)} />
      </div>
    </LayoutGroup>
  );
}

export default function App() {
  return (
    <BagProvider>
      <Lookbook />
    </BagProvider>
  );
}
