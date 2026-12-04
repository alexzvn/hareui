export default {
  slots: {
    root: 'h-command-palette',
    header: 'h-command-palette__header',
    input: 'h-command-palette__input',
    inputIcon: 'size-4 shrink-0 text-muted',
    inputField: 'h-command-palette__input-field',
    inputTrailingIcon: 'size-4 shrink-0 text-muted',
    loading: 'size-4 shrink-0 text-muted',
    back: [
      '-mx-1 size-8 rounded-lg px-0 text-muted [--button-height:--spacing(8)] md:size-6 md:[--button-height:--spacing(6)]',
      '[:where(&_svg)]:size-4 sm:[:where(&_svg)]:size-4',
    ],
    close: 'shrink-0',
    content: 'h-command-palette__content',
    viewport: 'h-command-palette__viewport',
    group: 'h-command-palette__group',
    label: 'h-command-palette__label',
    empty: 'h-command-palette__empty',
    footer: 'h-command-palette__footer',
    item: 'group/item h-command-palette__item',
    itemLeadingIcon: 'size-4 shrink-0 text-muted',
    itemLeadingAvatar: 'size-5 shrink-0 rounded-full [&_[data-slot=avatar-fallback]]:text-[0.5rem]',
    // The badge sits in the row instead of on an anchor's corner.
    itemLeadingChip: 'static mx-1 size-2 min-h-2 min-w-2 shrink-0 border-0 [transform:none]',
    itemWrapper: 'h-command-palette__item-wrapper',
    itemLabel: 'h-command-palette__item-label',
    itemLabelPrefix: 'h-command-palette__item-label-prefix',
    itemLabelBase: 'h-command-palette__item-label-base',
    itemLabelSuffix: 'h-command-palette__item-label-suffix',
    itemDescription: 'h-command-palette__item-description',
    itemTrailing: 'h-command-palette__item-trailing',
    itemTrailingIcon: 'size-4 shrink-0 text-muted',
    itemTrailingHighlightedIcon:
      'hidden size-4 shrink-0 text-muted group-data-highlighted/item:inline-flex',
    itemTrailingKbds: 'h-command-palette__item-trailing-kbds',
    itemTrailingKbd: 'text-xs',
  },
  variants: {
    // Width only: every size keeps the same density.
    size: {
      sm: { root: 'h-command-palette--sm' },
      md: {},
      lg: { root: 'h-command-palette--lg' },
    },
    // Per item (`item.active`): a resting fill, as if highlighted.
    active: {
      true: {
        item: 'h-command-palette__item--active',
        itemLeadingIcon: 'text-foreground',
      },
      false: {},
    },
  },
  defaultVariants: {
    size: 'md',
  },
}
