import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { ITEM_INDEX } from '../data/looks.js';

const KEY = 'atelier-noir-bag-v1';
const BagContext = createContext(null);
const lineKey = (itemId, size) => `${itemId}::${size}`;

function reducer(state, a) {
  switch (a.type) {
    case 'add': {
      const key = lineKey(a.itemId, a.size);
      const found = state.find((l) => l.key === key);
      return found
        ? state.map((l) => (l.key === key ? { ...l, qty: l.qty + 1 } : l))
        : [...state, { key, itemId: a.itemId, size: a.size, qty: 1 }];
    }
    case 'qty':
      return state
        .map((l) => (l.key === a.key ? { ...l, qty: l.qty + a.delta } : l))
        .filter((l) => l.qty > 0);
    case 'remove':
      return state.filter((l) => l.key !== a.key);
    case 'clear':
      return [];
    default:
      return state;
  }
}

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(raw) ? raw.filter((l) => l && ITEM_INDEX[l.itemId] && l.qty > 0) : [];
  } catch {
    return [];
  }
}

export function BagProvider({ children }) {
  const [lines, dispatch] = useReducer(reducer, undefined, load);
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(lines)); } catch { /* private mode */ }
  }, [lines]);

  const value = useMemo(() => {
    const detailed = lines.map((l) => ({ ...l, ...ITEM_INDEX[l.itemId] }));
    const count = lines.reduce((n, l) => n + l.qty, 0);
    const subtotal = detailed.reduce((s, l) => s + l.item.price * l.qty, 0);
    const inBag = new Set(lines.map((l) => l.itemId));
    return {
      lines: detailed, count, subtotal,
      hasItem: (itemId) => inBag.has(itemId),
      hasLook: (look) => look.items.every((i) => inBag.has(i.id)),
      add: (itemId, size) => dispatch({ type: 'add', itemId, size }),
      changeQty: (key, delta) => dispatch({ type: 'qty', key, delta }),
      remove: (key) => dispatch({ type: 'remove', key }),
      clear: () => dispatch({ type: 'clear' }),
    };
  }, [lines]);

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>;
}

export const useBag = () => useContext(BagContext);
