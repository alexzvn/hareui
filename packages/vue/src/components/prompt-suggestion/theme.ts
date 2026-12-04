export default {
  slots: {
    base: 'h-prompt-suggestion',
    header: 'h-prompt-suggestion__header',
    title: 'h-prompt-suggestion__title',
    description: 'h-prompt-suggestion__description',
    group: 'h-prompt-suggestion__group',
    groupHeader: 'h-prompt-suggestion__group-header',
    groupLabel: 'h-prompt-suggestion__group-label',
    groupDescription: 'h-prompt-suggestion__group-description',
    items: 'h-prompt-suggestion__items',
    item: 'h-prompt-suggestion__item',
    itemText: 'h-prompt-suggestion__item-text',
    itemLabel: 'h-prompt-suggestion__item-label',
    itemIcon: 'size-4 shrink-0',
    itemDescription: 'h-prompt-suggestion__item-description',
    itemTrailing: 'h-prompt-suggestion__item-trailing size-4',
    itemFooter: 'h-prompt-suggestion__item-footer',
    itemMeta: 'h-prompt-suggestion__item-meta',
    itemTags: 'h-prompt-suggestion__item-tags',
  },
  variants: {
    variant: {
      pill: { base: 'h-prompt-suggestion--pill' },
      card: { base: 'h-prompt-suggestion--card' },
    },
  },
  defaultVariants: {
    variant: 'pill',
  },
}
