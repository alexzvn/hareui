export default {
  slots: {
    root: 'h-dashboard-panel',
    body: 'h-dashboard-panel__body',
    handle: '',
  },
  variants: {
    size: {
      true: { root: 'h-dashboard-panel--sized' },
      false: {},
    },
  },
  defaultVariants: {
    size: false,
  },
}
