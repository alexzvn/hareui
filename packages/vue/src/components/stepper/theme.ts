export default {
  slots: {
    root: 'h-stepper',
    header: 'h-stepper__header',
    item: 'h-stepper__item',
    trigger: 'group/trigger h-stepper__trigger',
    indicator: 'h-stepper__indicator',
    icon: 'size-[55%] shrink-0',
    check: 'h-stepper__check',
    separator: 'h-stepper__separator',
    separatorFill: 'h-stepper__separator-fill',
    wrapper: 'h-stepper__wrapper',
    title: 'h-stepper__title',
    description: 'h-stepper__description',
    content: 'h-stepper__content',
  },
  variants: {
    orientation: {
      horizontal: { root: 'h-stepper--horizontal' },
      vertical: { root: 'h-stepper--vertical' },
    },
    size: {
      sm: { root: 'h-stepper--sm' },
      md: {},
      lg: { root: 'h-stepper--lg' },
    },
    color: {
      accent: {},
      success: { root: 'h-stepper--success' },
      warning: { root: 'h-stepper--warning' },
      danger: { root: 'h-stepper--danger' },
      default: { root: 'h-stepper--default' },
    },
  },
  defaultVariants: {
    orientation: 'horizontal',
    size: 'md',
    color: 'accent',
  },
}
