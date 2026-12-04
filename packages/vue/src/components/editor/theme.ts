export default {
  slots: {
    root: 'h-editor',
    content: 'h-editor__viewport',
    base: 'h-editor__content',
    footer: 'h-editor__footer',
  },
  variants: {
    variant: {
      primary: {},
      secondary: { root: 'h-editor--secondary' },
    },
    placeholderMode: {
      firstLine: { base: 'h-editor__content--placeholder-first-line' },
      everyLine: {},
    },
    disabled: {
      true: { root: 'h-editor--disabled' },
    },
  },
  defaultVariants: {
    variant: 'primary',
    placeholderMode: 'everyLine',
    disabled: false,
  },
}
