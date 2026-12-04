export default {
  slots: {
    base: 'h-code-block',
    header: 'h-code-block__header',
    label: 'h-code-block__label',
    labelText: 'h-code-block__label-text',
    icon: 'h-code-block__icon',
    actions: 'h-code-block__actions',
    copy: 'h-code-block__copy',
    copyIcons: 'h-code-block__copy-icons',
    copyIcon: 'h-code-block__copy-icon',
    checkIcon: 'h-code-block__check-icon',
    code: 'h-code-block__code',
    pre: 'h-code-block__pre',
    content: 'h-code-block__content',
    line: 'h-code-block__line',
    lineNumber: 'h-code-block__line-number',
    token: 'h-code-block__token',
  },
  variants: {
    copied: {
      true: { copyIcon: 'h-code-block__copy-icon--hidden' },
      false: { checkIcon: 'h-code-block__check-icon--hidden' },
    },
    filename: {
      true: { label: 'h-code-block__label--filename' },
    },
    copy: {
      true: { header: 'h-code-block__header--copy' },
    },
    hideHeader: {
      true: {},
    },
  },
  compoundVariants: [
    { hideHeader: true, copy: true, class: { code: 'h-code-block__code--clear-copy' } },
  ],
  defaultVariants: {
    copied: false,
  },
}
