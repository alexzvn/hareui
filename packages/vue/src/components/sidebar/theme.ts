export default {
  slots: {
    root: 'h-sidebar',
    container: 'h-sidebar__container',
    header: 'h-sidebar__header',
    wrapper: 'h-sidebar__wrapper',
    title: 'h-sidebar__title',
    description: 'h-sidebar__description',
    actions: 'h-sidebar__actions',
    close: 'h-sidebar__close',
    body: 'h-sidebar__body',
    footer: 'h-sidebar__footer',
    rail: 'h-sidebar__rail',
    handle: 'h-sidebar__handle',
    content: 'gap-0 p-0',
    overlay: '',
  },
  variants: {
    variant: {
      sidebar: {},
      floating: { root: 'h-sidebar--floating' },
      inset: { root: 'h-sidebar--inset' },
    },
    collapsible: {
      offcanvas: {},
      icon: { root: 'h-sidebar--icon' },
      none: { root: 'h-sidebar--none' },
    },
    side: {
      left: {},
      right: { root: 'h-sidebar--right' },
    },
    transition: {
      true: {},
      false: {
        root: 'h-sidebar--transition-false',
        header: 'h-sidebar__header--transition-false',
        body: 'h-sidebar__body--transition-false',
        footer: 'h-sidebar__footer--transition-false',
      },
    },
    mode: {
      slideover: {
        overlay: [
          'bg-background/1 backdrop-blur-sm',
          'data-[state=open]:[--tw-enter-opacity:1] data-[state=closed]:[--tw-exit-opacity:1]',
          'starting:backdrop-blur-none data-[state=closed]:backdrop-blur-none',
          '[&:where([data-state=open])]:[--tw-duration:500ms] [&:where([data-state=closed])]:[--tw-duration:500ms]',
          '[transition:backdrop-filter_500ms_cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none',
        ],
        content: [
          'w-[80vw] max-w-125 sm:w-[80vw]',
          '[&:where([data-state=open])]:[--tw-duration:500ms] [&:where([data-state=closed])]:[--tw-duration:500ms]',
          '[transition:translate_500ms_cubic-bezier(0.32,0.72,0,1)]',
        ],
      },
      drawer: {
        overlay: [
          'data-[state=open]:[--tw-enter-opacity:1] data-[state=closed]:[--tw-exit-opacity:1]',
          'starting:bg-transparent starting:backdrop-blur-none',
          'data-[state=closed]:bg-transparent data-[state=closed]:backdrop-blur-none',
          '[transition:background-color_250ms_cubic-bezier(0.32,0.72,0,1),backdrop-filter_250ms_cubic-bezier(0.32,0.72,0,1)]',
          'data-[state=closed]:[transition-duration:200ms] motion-reduce:transition-none',
        ],
      },
      modal: {},
    },
  },
  defaultVariants: {
    variant: 'sidebar',
    collapsible: 'offcanvas',
    side: 'left',
    transition: true,
    mode: 'slideover',
  },
}
