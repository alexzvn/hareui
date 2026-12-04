export default {
  slots: {
    base: 'h-item-card-group',
    header: 'h-item-card-group__header',
    title: 'h-item-card-group__title',
    description: 'h-item-card-group__description',
  },
  variants: {
    variant: {
      default: { base: 'h-item-card-group--default' },
      secondary: { base: 'h-item-card-group--secondary' },
      tertiary: { base: 'h-item-card-group--tertiary' },
      outline: { base: 'h-item-card-group--outline' },
      transparent: { base: 'h-item-card-group--transparent' },
    },
    layout: {
      list: { base: 'h-item-card-group--list' },
      grid: { base: 'h-item-card-group--grid', header: 'h-item-card-group__header--grid' },
    },
  },
  defaultVariants: {
    variant: 'default',
    layout: 'list',
  },
}
