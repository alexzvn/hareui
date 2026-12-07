export default {
  slots: {
    base: 'h-rating',
    items: 'h-rating__items',
    item: 'h-rating__item',
    icon: 'h-rating__icon',
    fill: 'h-rating__fill',
    step: 'h-rating__step',
  },
  variants: {
    color: {
      warning: {},
      accent: { base: 'h-rating--accent' },
      success: { base: 'h-rating--success' },
      danger: { base: 'h-rating--danger' },
      default: { base: 'h-rating--default' },
    },
    size: {
      sm: { base: 'h-rating--sm' },
      md: {},
      lg: { base: 'h-rating--lg' },
    },
    orientation: {
      horizontal: {},
      vertical: { base: 'h-rating--vertical' },
    },
    readonly: {
      true: { base: 'h-rating--readonly' },
      false: {},
    },
    disabled: {
      true: { base: 'h-rating--disabled' },
      false: {},
    },
  },
  defaultVariants: {
    color: 'warning',
    size: 'md',
    orientation: 'horizontal',
    readonly: false,
    disabled: false,
  },
}
