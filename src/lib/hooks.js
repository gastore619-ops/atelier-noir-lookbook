import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

/** Live size of an element (px). Uses ResizeObserver. */
export function useElementSize(ref) {
  const [size, setSize] = useState({ w: 0, h: 0 });
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const read = () => setSize((s) => (s.w === el.clientWidth && s.h === el.clientHeight ? s : { w: el.clientWidth, h: el.clientHeight }));
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return size;
}

export function useMediaQuery(query) {
  const get = () => (typeof window !== 'undefined' && window.matchMedia ? window.matchMedia(query).matches : false);
  const [match, setMatch] = useState(get);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatch(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [query]);
  return match;
}

/** HH:MM, refreshed every 20s. */
export function useClock() {
  const fmt = () => new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 20000);
    return () => clearInterval(id);
  }, []);
  return t;
}

/** Soft generative ambience (WebAudio) — starts only from a user gesture. */
export function useAmbience() {
  const [on, setOn] = useState(false);
  const ref = useRef(null);

  const build = () => {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    const ctx = new Ctx();
    const master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
    const filter = ctx.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = 520; filter.Q.value = 0.6; filter.connect(master);
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.06;
    const lfoGain = ctx.createGain(); lfoGain.gain.value = 260; lfo.connect(lfoGain); lfoGain.connect(filter.frequency);
    const voices = [[55, 'triangle', 0], [110, 'sine', 4], [164.81, 'sine', -5], [220, 'sine', 7]].map(([f, type, detune]) => {
      const o = ctx.createOscillator(); o.type = type; o.frequency.value = f; o.detune.value = detune;
      const g = ctx.createGain(); g.gain.value = 0.25; o.connect(g); g.connect(filter); o.start(); return o;
    });
    lfo.start();
    return { ctx, master, stop: () => { voices.forEach((o) => o.stop()); lfo.stop(); ctx.close(); } };
  };

  const toggle = useCallback(() => {
    setOn((prev) => {
      const next = !prev;
      if (next) {
        if (!ref.current) ref.current = build();
        const a = ref.current;
        if (a) { a.ctx.resume(); a.master.gain.cancelScheduledValues(a.ctx.currentTime); a.master.gain.linearRampToValueAtTime(0.045, a.ctx.currentTime + 1.6); }
      } else if (ref.current) {
        const a = ref.current; a.master.gain.cancelScheduledValues(a.ctx.currentTime); a.master.gain.linearRampToValueAtTime(0, a.ctx.currentTime + 0.6);
      }
      return next;
    });
  }, []);

  useEffect(() => () => { ref.current?.stop(); ref.current = null; }, []);
  return [on, toggle];
}
