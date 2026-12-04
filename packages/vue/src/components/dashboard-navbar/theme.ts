export default {
  slots: {
    root: 'h-dashboard-navbar',
    left: 'h-dashboard-navbar__left',
    title: 'h-dashboard-navbar__title',
    center: 'h-dashboard-navbar__center',
    right: 'h-dashboard-navbar__right',
    toggle: 'h-dashboard-navbar__toggle',
  },
  variants: {
    toggleSide: {
      left: {},
      right: { toggle: 'h-dashboard-navbar__toggle--right' },
    },
  },
  defaultVariants: {
    toggleSide: 'left',
  },
}
