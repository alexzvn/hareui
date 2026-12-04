export default {
  slots: {
    root: 'h-splitter',
    panel: 'h-splitter__panel',
    handle: 'h-splitter__handle',
    indicator: 'h-splitter__indicator',
    icon: 'h-splitter__icon',
  },
  variants: {
    orientation: {
      horizontal: {},
      vertical: {
        handle: 'h-splitter__handle--vertical',
        indicator: 'h-splitter__indicator--vertical',
      },
    },
    variant: {
      primary: {},
      secondary: { handle: 'h-splitter__handle--secondary' },
      tertiary: { handle: 'h-splitter__handle--tertiary' },
    },
    type: {
      line: {},
      drag: { indicator: 'h-splitter__indicator--drag' },
      pill: {},
      handle: { handle: 'h-splitter__handle--handle' },
    },
  },
  defaultVariants: {
    orientation: 'horizontal',
    variant: 'primary',
    type: 'line',
  },
}
