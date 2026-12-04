export default {
  slots: {
    base: 'h-form-field',
    wrapper: 'h-form-field__wrapper',
    labelWrapper: 'h-form-field__label-wrapper',
    label: '',
    hint: 'h-form-field__hint',
    description: '',
    container: 'h-form-field__container',
    error: '',
    help: '',
  },
  variants: {
    size: {
      sm: { label: 'h-form-field__label--sm' },
      md: {},
      lg: {
        label: 'h-form-field__label--lg',
        hint: 'h-form-field__hint--lg',
        description: 'h-form-field__description--lg',
        error: 'h-form-field__error--lg',
        help: 'h-form-field__help--lg',
      },
    },
  },
  defaultVariants: {
    size: 'md',
  },
}
