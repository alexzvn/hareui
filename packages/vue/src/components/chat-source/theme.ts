export default {
  slots: {
    base: 'h-chat-source',
    trigger: 'h-chat-source__trigger',
    icon: 'h-chat-source__icon',
    favicon: 'h-chat-source__favicon',
    iconFallback: 'h-chat-source__icon-fallback',
    title: 'h-chat-source__title',
    preview: 'h-chat-source__preview',
    previewDialog: 'h-chat-source__preview-dialog',
    previewLink: 'h-chat-source__preview-link',
    previewHeader: 'h-chat-source__preview-header',
    previewDomain: 'h-chat-source__preview-domain',
    previewTitle: 'h-chat-source__preview-title',
    previewDescription: 'h-chat-source__preview-description',
  },
  variants: {
    link: {
      true: { base: 'h-chat-source--link' },
    },
  },
  defaultVariants: {
    link: false,
  },
}
