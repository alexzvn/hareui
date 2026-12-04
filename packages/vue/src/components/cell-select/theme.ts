export default {
  slots: {
    base: '',
    trigger: 'h-cell-select__trigger',
    label: 'h-cell-select__label',
    value: 'h-cell-select__value',
    indicator: 'h-cell-select__indicator',
    popover: '',
  },
  variants: {
    variant: {
      default: {},
      secondary: { trigger: 'h-cell-select__trigger--secondary' },
    },
  },
  defaultVariants: {
    variant: 'default',
  },
}
