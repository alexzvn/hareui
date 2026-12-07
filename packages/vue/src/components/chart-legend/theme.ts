export default {
  slots: {
    base: 'h-chart-legend',
    item: 'h-chart-legend__item',
    trigger: 'h-chart-legend__trigger',
    indicator: 'h-chart-legend__indicator',
    label: 'h-chart-legend__label',
    value: 'h-chart-legend__value',
    percent: 'h-chart-legend__percent',
  },
  variants: {
    orientation: {
      horizontal: {},
      vertical: { base: 'h-chart-legend--vertical' },
    },
    indicator: {
      dot: {},
      line: { base: 'h-chart-legend--line' },
    },
    toggleable: {
      true: { base: 'h-chart-legend--toggleable' },
    },
  },
  defaultVariants: {
    orientation: 'horizontal',
    indicator: 'dot',
  },
}
