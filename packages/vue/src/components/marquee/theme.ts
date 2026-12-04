// - 64px between items and between copies (`--marquee-gap`), one loop every 20s (`--marquee-duration`). Set either
//   variable on the root to change them.
// - The edge fade covers a third of each end, from `--background` to transparent, above the content.
// - Copies hold still when reduced motion is requested (system setting or `data-reduce-motion="true"`).
// - Right-to-left pages slide the other way, so the strip still runs from the end towards the start.
export default {
  slots: {
    root: 'h-marquee',
    content: 'h-marquee__content',
  },
  variants: {
    orientation: {
      horizontal: { root: 'h-marquee--horizontal' },
      vertical: { root: 'h-marquee--vertical' },
    },
    pauseOnHover: {
      true: { root: 'h-marquee--pause-on-hover' },
    },
    reverse: {
      true: { root: 'h-marquee--reverse' },
    },
    overlay: {
      true: { root: 'h-marquee--overlay' },
    },
  },
  defaultVariants: {
    orientation: 'horizontal',
    overlay: true,
  },
}
