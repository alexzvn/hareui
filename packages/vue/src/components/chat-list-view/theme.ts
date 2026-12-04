export default {
  slots: {
    base: 'w-full',
    item: '',
    selectionCell: '',
    icon: 'size-4 shrink-0 text-muted',
    text: 'h-chat-list-view__text',
    title: 'h-chat-list-view__title',
    preview: 'h-chat-list-view__preview',
    meta: 'h-chat-list-view__meta',
  },
  variants: {
    density: {
      comfortable: {},
      compact: {},
    },
    variant: {
      primary: {},
      secondary: {
        item: 'data-[selected=true]:bg-default data-[selected=true]:hover:bg-default-hover',
      },
    },
  },
  defaultVariants: {
    density: 'comfortable',
    variant: 'secondary',
  },
}
