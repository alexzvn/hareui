export default {
  slots: {
    base: 'h-chart-tooltip',
    header: 'h-chart-tooltip__header',
    item: 'h-chart-tooltip__item',
    indicator: 'h-chart-tooltip__indicator',
    label: 'h-chart-tooltip__label',
    value: 'h-chart-tooltip__value',
  },
  variants: {
    indicator: {
      dot: {},
      line: { indicator: 'h-chart-tooltip__indicator--line' },
    },
  },
  defaultVariants: {
    indicator: 'dot',
  },
}
