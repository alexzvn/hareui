export default {
  slots: {
    root: 'h-toc',
    container: 'h-toc__container',
    top: 'h-toc__top',
    bottom: 'h-toc__bottom',
    trigger: 'group h-toc__trigger',
    title: 'h-toc__title',
    trailing: 'h-toc__trailing',
    trailingIcon: [
      'size-4 shrink-0 text-muted lg:hidden',
      'transition-transform duration-200 ease-out motion-reduce:transition-none group-data-[state=open]:rotate-180',
    ],
    content: 'h-toc__content',
    list: 'h-toc__list',
    listWithChildren: 'h-toc__sublist',
    item: 'h-toc__item',
    itemWithChildren: 'h-toc__item-with-children',
    link: 'group h-toc__link',
    linkText: 'h-toc__link-text',
    indicator: 'h-toc__indicator',
    indicatorLine: 'h-toc__indicator-line',
    indicatorActive: 'h-toc__indicator-active',
    marks: 'h-toc__marks',
    mark: 'h-toc__mark',
    panel: 'h-toc__panel',
    panelLink: 'h-toc__panel-link',
  },
  variants: {
    variant: {
      list: { root: 'h-toc--list' },
      floating: { root: 'h-toc--floating' },
    },
    side: {
      left: { marks: 'h-toc__marks--left' },
      right: {},
    },
    color: {
      default: { root: 'h-toc--default', panel: 'h-toc__panel--default' },
      accent: {},
      success: { root: 'h-toc--success', panel: 'h-toc__panel--success' },
      warning: { root: 'h-toc--warning', panel: 'h-toc__panel--warning' },
      danger: { root: 'h-toc--danger', panel: 'h-toc__panel--danger' },
    },
    highlightColor: {
      default: { indicatorActive: 'h-toc__indicator-active--default' },
      accent: {},
      success: { indicatorActive: 'h-toc__indicator-active--success' },
      warning: { indicatorActive: 'h-toc__indicator-active--warning' },
      danger: { indicatorActive: 'h-toc__indicator-active--danger' },
    },
    active: {
      true: {
        link: 'h-toc__link--active',
        mark: 'h-toc__mark--active',
        panelLink: 'h-toc__panel-link--active',
      },
      false: {},
    },
    highlight: {
      true: {},
      false: {},
    },
    highlightVariant: {
      straight: {},
      circuit: {},
    },
    body: {
      true: { bottom: 'h-toc__bottom--body' },
    },
  },
  compoundVariants: [
    {
      highlight: true,
      highlightVariant: 'straight',
      class: { root: 'h-toc--highlight-straight' },
    },
    {
      highlight: true,
      highlightVariant: 'circuit',
      class: { root: 'h-toc--highlight-circuit' },
    },
  ],
  defaultVariants: {
    variant: 'list',
    side: 'right',
    color: 'accent',
    highlightColor: 'accent',
    highlight: false,
    highlightVariant: 'straight',
  },
}
