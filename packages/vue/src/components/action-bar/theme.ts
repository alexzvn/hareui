export default {
  slots: {
    base: 'h-action-bar',
    toolbar: 'h-action-bar__toolbar',
    prefix: 'h-action-bar__prefix',
    content: 'h-action-bar__content',
    suffix: 'h-action-bar__suffix',
    label: 'h-action-bar__label',
  },
  variants: {
    orientation: {
      horizontal: {},
      vertical: {
        prefix: 'h-action-bar__prefix--vertical',
        content: 'h-action-bar__content--vertical',
        suffix: 'h-action-bar__suffix--vertical',
      },
    },
  },
  defaultVariants: {
    orientation: 'horizontal',
  } as const,
}
