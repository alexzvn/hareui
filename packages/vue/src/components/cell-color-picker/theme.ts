export default {
  slots: {
    base: 'h-cell-color-picker',
    trigger: 'h-cell-color-picker__trigger',
    label: 'h-cell-color-picker__label',
    valueDisplay: 'h-cell-color-picker__value-display',
    swatch: 'h-cell-color-picker__swatch',
    popover: '',
    presets: 'h-cell-color-picker__presets',
  },
  variants: {
    variant: {
      default: {},
      secondary: { trigger: 'h-cell-color-picker__trigger--secondary' },
    },
  },
  defaultVariants: {
    variant: 'default',
  },
}
