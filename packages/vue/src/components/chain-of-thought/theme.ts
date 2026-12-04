export default {
  slots: {
    base: 'h-chain-of-thought',
    heading: '',
    trigger: 'h-chain-of-thought__trigger',
    indicator: 'h-chain-of-thought__indicator',
    content: '',
    body: 'h-chain-of-thought__body',
    steps: 'h-chain-of-thought__steps',
    step: 'h-chain-of-thought__step',
    stepHeader: 'h-chain-of-thought__step-header',
    stepStatus: '',
    stepIndicator: 'h-chain-of-thought__step-indicator',
    stepIcon: 'h-chain-of-thought__step-icon',
    stepLabel: 'h-chain-of-thought__step-label',
    stepContent: 'h-chain-of-thought__step-content',
  },
  variants: {
    streaming: {
      true: { base: 'h-chain-of-thought--streaming' },
    },
    status: {
      pending: { step: 'h-chain-of-thought__step--pending' },
      active: {},
      done: {},
    },
  },
  defaultVariants: {
    streaming: false,
    status: 'done',
  },
}
