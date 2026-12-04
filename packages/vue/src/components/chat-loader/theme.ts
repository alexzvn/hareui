export default {
  slots: {
    base: 'h-chat-loader',
    dot: 'h-chat-loader__dot',
    pulse: 'h-chat-loader__pulse',
    spinner: '',
    avatar: 'h-chat-loader__avatar',
    bars: 'h-chat-loader__bars',
    bar: 'h-chat-loader__bar',
    label: '',
  },
  variants: {
    variant: {
      dots: {},
      pulse: { base: 'h-chat-loader--pulse' },
      spinner: { base: 'h-chat-loader--spinner' },
      skeleton: { base: 'h-chat-loader--skeleton' },
    },
    size: {
      sm: { base: 'h-chat-loader--sm' },
      md: {},
      lg: { base: 'h-chat-loader--lg' },
    },
  },
  defaultVariants: {
    variant: 'dots',
    size: 'md',
  },
}
