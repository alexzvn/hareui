export default {
  slots: {
    base: 'h-drop-zone',
    area: 'h-drop-zone__area',
    // Visually hidden button (`sr-only` in the markup) that makes the area focusable: Enter / Space open the
    // picker, paste adds files
    focusTarget: '',
    icon: 'h-drop-zone__icon',
    label: 'h-drop-zone__label',
    description: 'h-drop-zone__description',
    // Rendered with the outline Button underneath
    trigger: 'h-drop-zone__trigger',
    input: '',
    fileList: 'h-drop-zone__file-list',
    fileItem: 'h-drop-zone__file-item',
    fileFormatIcon: 'h-drop-zone__file-format-icon',
    fileFormatIconBadge: 'h-drop-zone__file-format-icon-badge',
    fileInfo: 'h-drop-zone__file-info',
    fileName: 'h-drop-zone__file-name',
    fileMeta: 'h-drop-zone__file-meta',
    // Rendered with the ProgressBar (`size="sm"`) underneath
    fileProgress: 'h-drop-zone__file-progress',
    fileRetryTrigger: 'h-drop-zone__file-retry-trigger',
    fileRemoveTrigger: 'h-drop-zone__file-remove-trigger',
  },
}
