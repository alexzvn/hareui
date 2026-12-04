export default {
  slots: {
    base: 'h-list-view',
    item: 'h-list-view__item',
    selectionCell: 'h-list-view__selection-cell',
    content: 'h-list-view__content',
    icon: 'size-4 shrink-0 text-muted',
    text: 'h-list-view__text',
    label: 'h-list-view__label',
    description: 'h-list-view__description',
    action: 'h-list-view__action',
    emptyState: 'h-list-view__empty-state',
  },
  variants: {
    variant: {
      primary: { base: 'h-list-view--primary', item: 'h-list-view__item--primary' },
      secondary: { item: 'h-list-view__item--secondary' },
    },
  },
  defaultVariants: {
    variant: 'primary',
  },
}
