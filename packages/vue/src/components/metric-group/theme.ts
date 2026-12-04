export default {
  slots: {
    base: 'h-metric-group',
  },
  variants: {
    stacked: {
      true: { base: 'h-metric-group--stacked' },
      false: {},
      sm: { base: 'h-metric-group--stacked-sm' },
      md: { base: 'h-metric-group--stacked-md' },
      lg: { base: 'h-metric-group--stacked-lg' },
      xl: { base: 'h-metric-group--stacked-xl' },
    },
  },
  defaultVariants: {
    stacked: false,
  },
}
