export default {
  slots: {
    base: 'h-metric',
    list: 'h-metric__list',
    header: 'h-metric__header',
    icon: 'h-metric__icon',
    title: 'h-metric__title',
    actions: 'h-metric__actions',
    actionsIcon: 'h-metric__actions-icon',
    content: 'h-metric__content',
    value: 'h-metric__value',
    trend: '',
    progress: 'h-metric__progress',
    chart: 'h-metric__chart',
    separator: 'h-metric__separator',
    footer: 'h-metric__footer',
  },
  variants: {
    chartPlacement: {
      bottom: { chart: 'h-metric__chart--bottom' },
      inline: {
        content: 'h-metric__content--inline',
        value: 'h-metric__value--inline',
        trend: 'h-metric__trend--inline',
        chart: 'h-metric__chart--inline',
      },
    },
    status: {
      success: { icon: 'h-metric__icon--success' },
      warning: { icon: 'h-metric__icon--warning' },
      danger: { icon: 'h-metric__icon--danger' },
    },
  },
  defaultVariants: {
    chartPlacement: 'bottom',
  },
}
