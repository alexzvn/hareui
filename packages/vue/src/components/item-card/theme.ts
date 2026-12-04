export default {
  slots: {
    base: 'h-item-card',
    icon: 'h-item-card__icon',
    content: 'h-item-card__content',
    title: 'h-item-card__title',
    description: 'h-item-card__description',
    action: 'h-item-card__action',
  },
  variants: {
    variant: {
      default: { base: 'h-item-card--default' },
      secondary: { base: 'h-item-card--secondary', icon: 'h-item-card__icon--secondary' },
      tertiary: { base: 'h-item-card--tertiary', icon: 'h-item-card__icon--tertiary' },
      outline: { base: 'h-item-card--outline' },
      transparent: { base: 'h-item-card--transparent' },
    },
    group: {
      none: {},
      list: { base: 'h-item-card--list' },
      grid: { base: 'h-item-card--grid' },
    },
    pressable: {
      true: { base: 'h-item-card--pressable', title: 'h-item-card__title--pressable' },
    },
    disabled: {
      true: { base: 'h-item-card--disabled' },
    },
  },
  defaultVariants: {
    variant: 'default',
    group: 'none',
  },
}
