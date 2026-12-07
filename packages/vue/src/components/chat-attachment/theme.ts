export default {
  slots: {
    base: 'h-chat-attachment',
    preview: 'h-chat-attachment__preview',
    image: 'h-chat-attachment__image',
    icon: 'h-chat-attachment__icon',
    spinner: '',
    info: 'h-chat-attachment__info',
    name: 'h-chat-attachment__name',
    shimmer: 'h-chat-attachment__shimmer',
    size: 'h-chat-attachment__size',
    remove: 'h-chat-attachment__remove',
    removeIcon: 'h-chat-attachment__remove-icon',
    overlay: 'h-chat-attachment__overlay',
    errorIcon: 'h-chat-attachment__error-icon',
  },
  variants: {
    variant: {
      media: { base: 'h-chat-attachment--media' },
      file: {},
    },
    status: {
      idle: {},
      uploading: {},
      error: { base: 'h-chat-attachment--error' },
    },
  },
  defaultVariants: {
    variant: 'file',
    status: 'idle',
  },
}
