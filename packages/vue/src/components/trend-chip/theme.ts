export default {
  slots: {
    base: '',
    label: 'h-trend-chip__label',
    indicator: 'h-trend-chip__indicator',
    prefix: '',
    value: 'h-trend-chip__value',
    suffix: 'h-trend-chip__suffix',
  },
  variants: {
    size: {
      sm: {},
      md: { indicator: 'h-trend-chip__indicator--md' },
      lg: { indicator: 'h-trend-chip__indicator--lg' },
    },
  },
  defaultVariants: {
    size: 'sm',
  },
}
