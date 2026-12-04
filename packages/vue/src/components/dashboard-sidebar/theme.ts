export default {
  slots: {
    root: 'h-dashboard-sidebar',
    header: 'h-dashboard-sidebar__header',
    body: 'h-dashboard-sidebar__body',
    footer: 'h-dashboard-sidebar__footer',
    toggle: 'h-dashboard-sidebar__toggle',
    handle: '',
    content: 'md:hidden',
    overlay: 'md:hidden',
  },
  variants: {
    mode: {
      slideover: {
        overlay: [
          'bg-background/1 backdrop-blur-sm',
          '[&:where([data-state=open])]:[--tw-duration:500ms] [&:where([data-state=closed])]:[--tw-duration:500ms]',
          '[transition:opacity_500ms_cubic-bezier(0.32,0.72,0,1)]',
        ],
        content: [
          'w-78 max-w-[calc(100vw-3rem)] sm:w-78',
          '[&:where([data-state=open])]:[--tw-duration:500ms] [&:where([data-state=closed])]:[--tw-duration:500ms]',
          '[transition:translate_500ms_cubic-bezier(0.32,0.72,0,1)]',
        ],
      },
      modal: {},
      drawer: {},
    },
    side: {
      left: {},
      right: { root: 'h-dashboard-sidebar--right' },
    },
    toggleSide: {
      left: { toggle: 'h-dashboard-sidebar__toggle--left' },
      right: {},
    },
  },
  defaultVariants: {
    side: 'left',
    toggleSide: 'right',
  },
}
