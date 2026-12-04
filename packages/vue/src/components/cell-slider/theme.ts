export default {
  slots: {
    base: 'h-cell-slider',
    track: 'h-cell-slider__track',
    fill: 'h-cell-slider__fill',
    thumb: 'h-cell-slider__thumb',
    label: 'h-cell-slider__label',
    output: 'h-cell-slider__output',
  },
  variants: {
    variant: {
      default: {},
      secondary: { base: 'h-cell-slider--secondary' },
    },
  },
  defaultVariants: {
    variant: 'default',
  },
}
