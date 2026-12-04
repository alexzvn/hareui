export default {
  slots: {
    root: 'h-timeline',
    item: 'h-timeline__item',
    container: 'h-timeline__container',
    indicator: 'h-timeline__indicator',
    avatar: 'h-timeline__avatar',
    separator: 'h-timeline__separator',
    wrapper: 'h-timeline__wrapper',
    date: 'h-timeline__date',
    title: 'h-timeline__title',
    description: 'h-timeline__description',
  },
  variants: {
    orientation: {
      vertical: { root: 'h-timeline--vertical' },
      horizontal: { root: 'h-timeline--horizontal' },
    },
    axis: {
      start: {},
      center: {},
    },
    side: {
      start: { wrapper: 'h-timeline__wrapper--start', date: 'h-timeline__date--start' },
      end: {},
    },
    size: {
      sm: { root: 'h-timeline--sm' },
      md: {},
      lg: { root: 'h-timeline--lg' },
    },
    density: {
      compact: { root: 'h-timeline--compact' },
      comfortable: {},
    },
    color: {
      accent: {},
      success: { root: 'h-timeline--success' },
      warning: { root: 'h-timeline--warning' },
      danger: { root: 'h-timeline--danger' },
    },
    status: {
      default: {},
      current: { indicator: 'h-timeline__indicator--current' },
      success: { indicator: 'h-timeline__indicator--success' },
      warning: { indicator: 'h-timeline__indicator--warning' },
      danger: { indicator: 'h-timeline__indicator--danger' },
      muted: { indicator: 'h-timeline__indicator--muted' },
    },
    hasAvatar: {
      true: { indicator: 'h-timeline__indicator--avatar' },
    },
    filled: {
      true: { separator: 'h-timeline__separator--filled' },
    },
  },
  compoundVariants: [
    { orientation: 'vertical', axis: 'center', class: { root: 'h-timeline--center' } },
  ],
  defaultVariants: {
    orientation: 'vertical',
    axis: 'start',
    side: 'end',
    size: 'md',
    density: 'comfortable',
    color: 'accent',
    status: 'default',
  },
}
