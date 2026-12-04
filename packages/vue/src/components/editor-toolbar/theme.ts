export default {
  slots: {
    root: 'h-editor-toolbar',
    base: 'flex items-center gap-1',
    group: 'h-editor-toolbar__group',
    separator: 'h-editor-toolbar__separator',
    button: 'shrink-0 [--toggle-button-fg-selected:var(--accent)]',
    urlTrigger: 'h-editor-toolbar__url-trigger',
    urlPopover: 'w-80 cursor-auto [border-radius:var(--radius-2xl)]',
    urlForm: 'flex flex-col gap-3 p-3',
    urlActions: 'h-editor-toolbar__url-actions',
  },
  variants: {
    layout: {
      fixed: { base: 'min-h-12 w-full flex-wrap p-2' },
      bubble: { base: 'w-fit' },
      floating: { base: 'w-fit' },
    },
  },
  defaultVariants: {
    layout: 'fixed',
  } as const,
}
