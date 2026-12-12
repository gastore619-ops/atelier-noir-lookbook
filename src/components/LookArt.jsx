import { memo, useId } from 'react';

/* ── Vector "studio shot" generator ─────────────────────────────────────────
   Draws a full-body model (high-angle crop) from a look's `art` params, so every
   look is visually distinct and no network image can ever fail to load.
   If a look has `image`, that photo is used instead.                          */

const shade = (hex, amt) => {
  const n = parseInt(hex.slice(1), 16);
  const f = (c) => Math.max(0, Math.min(255, Math.round(c + amt * 255)));
  return `#${[(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => f(c).toString(16).padStart(2, '0')).join('')}`;
};

function Hair({ style, color }) {
  switch (style) {
    case 'long':
      return (<g fill={color}><ellipse cx="150" cy="46" rx="25" ry="28" /><path d="M124 48 Q120 96 132 112 L146 84 L154 84 L168 112 Q180 96 176 48 Z" /></g>);
    case 'bun':
      return (<g fill={color}><ellipse cx="150" cy="44" rx="23" ry="25" /><circle cx="150" cy="17" r="11" /></g>);
    case 'buzz':
      return <ellipse cx="150" cy="44" rx="22" ry="24" fill={color} opacity=".85" />;
    default:
      return (<g fill={color}><ellipse cx="150" cy="43" rx="24" ry="26" /><path d="M126 50 Q124 24 150 22 Q176 24 174 50 Q166 34 150 34 Q134 34 126 50Z" /></g>);
  }
}

function Arm({ art, mirror }) {
  const { skin, top } = art;
  const sleeveColor = top.sleeve || top.color;
  const short = top.type === 'polo';
  const d = short ? 'M98 100 L72 112 L66 152 L94 158 L102 130 Z' : 'M98 100 L72 112 L58 204 L82 210 L102 140 Z';
  return (
    <g transform={mirror ? 'translate(300 0) scale(-1 1)' : undefined}>
      {short && <path d="M66 150 L58 204 L80 210 L92 156 Z" fill={skin} />}
      <ellipse cx="68" cy="216" rx="10" ry="12" fill={skin} />
      <path d={d} fill={sleeveColor} />
      <path d={d} fill="#000" opacity=".08" />
    </g>
  );
}

function Torso({ art, uid }) {
  const { top, skin } = art;
  const boxy = top.fit === 'boxy';
  const hemY = boxy ? 232 : 216;
  const path = boxy
    ? 'M90 100 Q150 84 210 100 L206 232 L94 232 Z'
    : 'M100 100 Q150 86 200 100 L190 216 L110 216 Z';
  const lx = boxy ? 94 : 110; const rx = boxy ? 206 : 190;
  const acc = top.accent || shade(top.color, 0.18);
  const dark = 'rgba(0,0,0,.16)';
  return (
    <g>
      {top.type === 'hoodie' && <ellipse cx="150" cy="98" rx="38" ry="20" fill={shade(top.color, -0.08)} />}
      <rect x="141" y="68" width="18" height="30" rx="7" fill={skin} />
      <path d={path} fill={top.color} />
      <path d={path} fill={`url(#${uid}s)`} />
      {top.detail === 'cable' && [0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${lx + 18 + i * 16} 112 q6 18 0 36 q-6 18 0 36 q6 8 0 14`} stroke="rgba(255,255,255,.2)" strokeWidth="2.2" fill="none" />)}
      {top.detail === 'stripe' && [0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={lx} y={116 + i * 18} width={rx - lx} height="6" fill={acc} opacity=".85" />)}
      {top.detail === 'padded' && [0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${lx + 4} ${118 + i * 22} Q150 ${112 + i * 22} ${rx - 4} ${118 + i * 22}`} stroke="rgba(0,0,0,.22)" strokeWidth="2" fill="none" />)}
      {top.detail === 'collar' && (<g><path d="M136 92 L150 116 L164 92 Z" fill={acc} /><path d="M150 116 L150 232" stroke="rgba(0,0,0,.2)" strokeWidth="1.5" />{[130, 150, 170, 190].map((y) => <circle key={y} cx="150" cy={y} r="1.8" fill="rgba(0,0,0,.35)" />)}</g>)}
      {top.detail === 'zip' && <path d={`M150 92 L150 ${hemY}`} stroke="rgba(255,255,255,.3)" strokeWidth="2.4" />}
      {top.detail === 'hood' && <path d="M142 104 L140 150 M158 104 L160 150" stroke="rgba(255,255,255,.55)" strokeWidth="2" />}
      {top.detail === 'lapel' && (<g><path d="M150 232 L132 100 L150 94 L168 100 Z" fill={acc} /><path d={`M132 100 L146 170 L128 ${hemY - 10} L112 ${hemY - 30} Z`} fill={shade(top.color, 0.07)} /><path d={`M168 100 L154 170 L172 ${hemY - 10} L188 ${hemY - 30} Z`} fill={shade(top.color, 0.07)} />{[190, 210].map((y) => <circle key={y} cx="150" cy={y} r="2.6" fill="#000" opacity=".5" />)}</g>)}
      {top.type === 'vest' && <path d={`M${lx} 232 L${lx + 8} 104 M${rx} 232 L${rx - 8} 104`} stroke="rgba(0,0,0,.25)" strokeWidth="3" />}
      {top.type === 'sweater' && <rect x={lx} y={hemY - 10} width={rx - lx} height="10" fill={dark} />}
      {top.type === 'sweater' && <ellipse cx="150" cy="96" rx="20" ry="8" fill={shade(top.color, -0.1)} />}
      {top.type === 'sweater' && <ellipse cx="150" cy="97" rx="12" ry="5" fill={skin} />}
    </g>
  );
}

function Legs({ art }) {
  const { bottom, skin } = art;
  const c = bottom.color; const darker = shade(c, -0.07);
  const d = {
    straight: 'M108 208 L192 208 L188 300 L184 394 L156 394 L150 280 L144 394 L116 394 L112 300 Z',
    wide: 'M104 208 L196 208 L202 394 L153 394 L150 282 L147 394 L98 394 Z',
    tapered: 'M104 208 L196 208 L190 310 L180 394 L158 394 L150 284 L142 394 L120 394 L110 310 Z',
    short: 'M106 208 L194 208 L200 306 L153 306 L150 262 L147 306 L100 306 Z',
  }[bottom.type];
  const hem = bottom.type === 'short' ? 306 : 394;
  return (
    <g>
      {bottom.type === 'short' && (<g fill={skin}><rect x="108" y="300" width="36" height="92" rx="14" /><rect x="156" y="300" width="36" height="92" rx="14" /></g>)}
      <path d={d} fill={c} />
      <path d={d} fill={darker} opacity=".35" clipPath="inset(0 0 0 50%)" />
      <rect x="106" y="206" width="88" height="9" fill="rgba(0,0,0,.2)" />
      {bottom.detail === 'pleat' && <g stroke="rgba(0,0,0,.3)" strokeWidth="1.6"><path d="M128 216 L126 262" /><path d="M172 216 L174 262" /><path d={`M130 ${hem - 70} L130 ${hem - 4}`} opacity=".5" /><path d={`M170 ${hem - 70} L170 ${hem - 4}`} opacity=".5" /></g>}
      {bottom.detail === 'cargo' && <g fill="rgba(0,0,0,.18)" stroke="rgba(255,255,255,.14)"><rect x="108" y="286" width="24" height="30" rx="3" /><rect x="168" y="286" width="24" height="30" rx="3" /></g>}
    </g>
  );
}

function Shoe({ type, color }) {
  const sole = type === 'sneaker' ? '#f4f4f2' : '#141414';
  const hi = 'rgba(255,255,255,.28)';
  return (
    <g>
      {type === 'boot' && <path d="M114 358 L146 358 L149 410 Q149 421 138 421 L108 421 Q101 421 104 410 Z" fill={color} />}
      {type === 'sneaker' && <path d="M104 398 Q104 386 120 386 L138 386 Q152 388 152 404 L152 414 Q152 421 144 421 L110 421 Q104 421 104 414 Z" fill={color} />}
      {type === 'loafer' && <path d="M106 402 Q106 390 124 390 L142 390 Q152 392 152 406 L152 414 Q152 421 144 421 L110 421 Q104 421 106 414 Z" fill={color} />}
      <rect x="103" y="415" width="50" height="6" rx="3" fill={sole} />
      {type === 'loafer' && <rect x="120" y="396" width="22" height="4" rx="2" fill="rgba(255,255,255,.25)" />}
      {type === 'sneaker' && <path d="M112 396 L136 396" stroke="rgba(0,0,0,.25)" strokeWidth="2" />}
      <ellipse cx="122" cy={type === 'boot' ? 372 : 398} rx="7" ry="3" fill={hi} />
    </g>
  );
}

function Bag({ color }) {
  return (
    <g>
      <path d="M104 98 L196 218" stroke={color} strokeWidth="6" opacity=".9" />
      <rect x="176" y="200" width="44" height="36" rx="7" fill={color} />
      <rect x="176" y="200" width="44" height="12" rx="6" fill="rgba(255,255,255,.14)" />
      <circle cx="198" cy="214" r="3" fill="rgba(255,255,255,.5)" />
    </g>
  );
}

function LookArt({ look, className = '' }) {
  const uid = useId().replace(/:/g, '');
  if (look.image) {
    return <img src={look.image} alt={`Look ${look.no} — ${look.title}`} className={`h-full w-full object-cover ${className}`} draggable={false} />;
  }
  const { art } = look;
  return (
    <svg viewBox="0 0 300 450" preserveAspectRatio="xMidYMid slice" className={`block h-full w-full ${className}`} role="img" aria-label={`Look ${look.no} — ${look.title}`} draggable={false}>
      <defs>
        <linearGradient id={`${uid}b`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={art.bg[0]} /><stop offset="1" stopColor={art.bg[1]} /></linearGradient>
        <linearGradient id={`${uid}s`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity=".1" /><stop offset=".55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".2" /></linearGradient>
        <filter id={`${uid}f`} x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="7" /></filter>
      </defs>
      <rect width="300" height="450" fill={`url(#${uid}b)`} />
      <ellipse cx="150" cy="424" rx="112" ry="17" fill="#000" opacity=".2" filter={`url(#${uid}f)`} />
      <Hair style={art.hairStyle} color={art.hair} />
      <ellipse cx="150" cy="54" rx="17.5" ry="21" fill={art.skin} />
      <Legs art={art} />
      <g><Shoe type={art.shoes.type} color={art.shoes.color} /><g transform="translate(300 0) scale(-1 1)"><Shoe type={art.shoes.type} color={art.shoes.color} /></g></g>
      <Arm art={art} />
      <Arm art={art} mirror />
      <Torso art={art} uid={uid} />
      {art.bag && <Bag color={art.bag.color} />}
    </svg>
  );
}

export default memo(LookArt);
