export default {
  slots: {
    base: 'h-pressable-feedback',
    highlight: 'h-pressable-feedback__highlight',
    ripple: 'h-pressable-feedback__ripple',
    rippleWave: 'h-pressable-feedback__ripple-wave',
    hold: 'h-pressable-feedback__hold',
    progress: 'h-pressable-feedback__progress',
  },
  variants: {
    holdSweep: {
      right: {},
      left: { hold: 'h-pressable-feedback__hold--left' },
      down: { hold: 'h-pressable-feedback__hold--down' },
      up: { hold: 'h-pressable-feedback__hold--up' },
    },
    progressSweep: {
      right: {},
      left: { progress: 'h-pressable-feedback__progress--left' },
      down: { progress: 'h-pressable-feedback__progress--down' },
      up: { progress: 'h-pressable-feedback__progress--up' },
    },
  },
  defaultVariants: {
    holdSweep: 'right',
    progressSweep: 'right',
  } as const,
}
