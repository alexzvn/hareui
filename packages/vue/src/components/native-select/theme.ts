export default {
  slots: {
    base: 'h-native-select',
    trigger: 'h-native-select__trigger',
    select: 'h-native-select__select',
    indicator: 'h-native-select__indicator',
  },
  variants: {
    variant: {
      primary: {},
      secondary: { select: 'h-native-select__select--secondary' },
    },
    fullWidth: {
      true: { base: 'h-native-select--full-width' },
      false: {},
    },
  },
  defaultVariants: {
    variant: 'primary',
    fullWidth: false,
  },
}
