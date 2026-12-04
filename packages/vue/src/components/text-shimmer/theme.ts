// The text shows at 45% of the current colour. A hidden copy on top masks a full-colour band (`spread` either side
// of its centre) to the glyphs, and the band sweeps across on the compositor (a `transform` animation). The mask is
// `mask-clip: text` where supported, else an element mask of the text (`--text-shimmer-mask`). Both copies inherit the
// root's flex layout, so icons in the slot line up the same way. With reduced motion the band is gone and the text
// shows at full colour.
export default {
  slots: {
    base: 'h-text-shimmer',
    text: 'h-text-shimmer__text',
    highlight: 'h-text-shimmer__highlight',
  },
}
