export default {
  slots: {
    root: 'h-scroll-area',
    viewport: 'h-scroll-area__viewport',
    item: '',
  },
  variants: {
    orientation: {
      vertical: {},
      horizontal: { viewport: 'h-scroll-area__viewport--horizontal' },
    },
  },
  defaultVariants: {
    orientation: 'vertical',
  },
}
