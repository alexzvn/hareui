export default {
  slots: {
    base: 'h-map-marker',
    dot: 'h-map-marker__dot',
    label: 'h-map-marker__label',
    tooltip: 'h-map-marker__tooltip',
  },
  variants: {
    labelPosition: {
      top: {},
      bottom: { label: 'h-map-marker__label--bottom' },
    },
    side: {
      top: {},
      bottom: { tooltip: 'h-map-marker__tooltip--bottom' },
      left: { tooltip: 'h-map-marker__tooltip--left' },
      right: { tooltip: 'h-map-marker__tooltip--right' },
    },
  },
  defaultVariants: {
    labelPosition: 'top',
    side: 'top',
  },
}
