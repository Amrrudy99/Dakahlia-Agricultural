// Signature motif: an oversized outline "crop-name" watermark that sits behind
// a section. Purely decorative — hidden from assistive tech. Position with the
// `pos` prop (corner keyword) or a custom `style`.
const POS = {
  'top-start': { top: '-6%', insetInlineStart: '-3%' },
  'top-end': { top: '-6%', insetInlineEnd: '-3%' },
  'mid-start': { top: '18%', insetInlineStart: '-3%' },
  'mid-end': { top: '18%', insetInlineEnd: '-3%' },
  'bottom-end': { bottom: '-8%', insetInlineEnd: '-3%' },
};

export default function Ghost({ children, pos = 'top-end', light = false, style }) {
  return (
    <span
      className={'ghost' + (light ? ' ghost--light' : '')}
      aria-hidden="true"
      style={{ ...(POS[pos] || POS['top-end']), ...style }}
    >
      {children}
    </span>
  );
}
