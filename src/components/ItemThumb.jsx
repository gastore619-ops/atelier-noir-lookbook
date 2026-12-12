import { memo } from 'react';

/** Tiny garment icon — used in the HUD bubbles, bag lines and shop rows. */
function ItemThumb({ item, look, className = '' }) {
  const a = look.art;
  const fill = item.kind === 'top' ? a.top.color : item.kind === 'bottom' ? a.bottom.color : item.kind === 'shoe' ? a.shoes.color : a.bag?.color || '#2b2c28';
  return (
    <svg viewBox="0 0 64 64" className={`block h-full w-full ${className}`} aria-hidden="true">
      <rect width="64" height="64" fill="#ececea" />
      {item.kind === 'top' && <path d="M19 12 L27 9 Q32 16 37 9 L45 12 L57 24 L50 32 L45 28 L45 55 L19 55 L19 28 L14 32 L7 24 Z" fill={fill} />}
      {item.kind === 'bottom' && <path d="M19 8 L45 8 L48 57 L36 57 L32 26 L28 57 L16 57 Z" fill={fill} />}
      {item.kind === 'shoe' && (<g><path d="M7 39 Q7 31 15 31 L25 31 L33 39 L52 41 Q59 42 59 47 L59 51 L7 51 Z" fill={fill} /><rect x="7" y="49" width="52" height="5" rx="2.5" fill="#f4f4f2" stroke="#0003" strokeWidth=".6" /></g>)}
      {item.kind === 'bag' && (<g><path d="M22 24 Q22 12 32 12 Q42 12 42 24" fill="none" stroke={fill} strokeWidth="3" /><rect x="13" y="24" width="38" height="30" rx="5" fill={fill} /><rect x="13" y="24" width="38" height="9" rx="4" fill="#fff" opacity=".14" /></g>)}
    </svg>
  );
}
export default memo(ItemThumb);
