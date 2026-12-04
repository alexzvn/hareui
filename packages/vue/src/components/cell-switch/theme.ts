export default {
  slots: {
    base: 'h-cell-switch',
    trigger: 'h-cell-switch__trigger',
    label: 'h-cell-switch__label',
    control: 'h-cell-switch__control',
    thumb: '',
  },
  variants: {
    variant: {
      default: {},
      secondary: { base: 'h-cell-switch--secondary' },
    },
  },
  defaultVariants: {
    variant: 'default',
  },
}
