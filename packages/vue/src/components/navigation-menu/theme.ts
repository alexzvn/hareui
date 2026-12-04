export default {
  slots: {
    root: 'h-navigation-menu',
    list: 'h-navigation-menu__list',
    label: 'h-navigation-menu__label',
    item: 'h-navigation-menu__item',
    link: 'group h-navigation-menu__link',
    linkLeadingIcon: 'h-navigation-menu__link-leading-icon',
    linkLeadingAvatar: 'h-navigation-menu__link-leading-avatar',
    linkLeadingChip: '',
    linkLeadingAvatarSize: 'sm',
    linkLeadingChipSize: 'sm',
    linkTrailing: 'group h-navigation-menu__link-trailing',
    linkTrailingBadge: 'h-navigation-menu__link-trailing-badge',
    linkTrailingKbd: 'h-navigation-menu__link-trailing-kbd',
    linkTrailingIcon: 'h-navigation-menu__link-trailing-icon',
    linkLabel: 'h-navigation-menu__link-label',
    linkLabelExternalIcon: 'h-navigation-menu__link-label-external-icon',
    linkRow: 'group/row h-navigation-menu__link-row',
    linkActions: 'h-navigation-menu__link-actions',
    linkAction: 'h-navigation-menu__link-action',
    linkActionsMenu: 'h-navigation-menu__link-actions-menu',
    linkActionsItemIcon: 'h-navigation-menu__link-actions-item-icon',
    childList: 'h-navigation-menu__child-list',
    childLabel: 'h-navigation-menu__child-label',
    childItem: '',
    childLink: 'group h-navigation-menu__child-link',
    childLinkWrapper: 'h-navigation-menu__child-link-wrapper',
    childLinkIcon: 'h-navigation-menu__child-link-icon',
    childLinkLabel: 'h-navigation-menu__child-link-label',
    childLinkLabelExternalIcon: 'h-navigation-menu__child-link-label-external-icon',
    childLinkDescription: 'h-navigation-menu__child-link-description',
    separator: 'h-navigation-menu__separator',
    viewportWrapper: 'h-navigation-menu__viewport-wrapper',
    viewport: 'h-navigation-menu__viewport',
    content: 'h-navigation-menu__content',
    indicator: 'h-navigation-menu__indicator',
    arrow: 'h-navigation-menu__arrow',
  },
  variants: {
    color: {
      accent: { root: 'h-navigation-menu--accent' },
      default: {},
      success: { root: 'h-navigation-menu--success' },
      warning: { root: 'h-navigation-menu--warning' },
      danger: { root: 'h-navigation-menu--danger' },
    },
    highlightColor: {
      accent: { root: 'h-navigation-menu--highlight-accent' },
      default: {},
      success: { root: 'h-navigation-menu--highlight-success' },
      warning: { root: 'h-navigation-menu--highlight-warning' },
      danger: { root: 'h-navigation-menu--highlight-danger' },
    },
    variant: {
      pill: {},
      link: { root: 'h-navigation-menu--link' },
    },
    orientation: {
      horizontal: { root: 'h-navigation-menu--horizontal' },
      vertical: { root: 'h-navigation-menu--vertical' },
    },
    contentOrientation: {
      horizontal: {},
      vertical: { root: 'h-navigation-menu--content-vertical' },
    },
    active: {
      true: {
        link: 'h-navigation-menu__link--active',
        linkLeadingIcon: 'h-navigation-menu__link-leading-icon--active',
        childLink: 'h-navigation-menu__child-link--active',
        childLinkIcon: 'h-navigation-menu__child-link-icon--active',
      },
      false: {},
    },
    disabled: {
      true: { link: 'h-navigation-menu__link--disabled' },
    },
    highlight: {
      true: { root: 'h-navigation-menu--highlight' },
    },
    level: {
      true: {},
    },
    collapsed: {
      true: {},
    },
    actions: {
      true: {},
    },
    // Per `actions` entry: a destructive one
    danger: {
      true: { linkActionsItemIcon: 'h-navigation-menu__link-actions-item-icon--danger' },
    },
  },
  compoundVariants: [
    {
      orientation: 'vertical',
      collapsed: true,
      class: {
        root: 'h-navigation-menu--collapsed',
        content: 'h-navigation-menu__content--collapsed',
        childList: 'h-navigation-menu__child-list--collapsed',
        childLink: 'h-navigation-menu__child-link--collapsed',
        childLinkIcon: 'h-navigation-menu__child-link-icon--collapsed',
      },
    },
  ],
  defaultVariants: {
    color: 'default',
    highlightColor: 'default',
    variant: 'pill',
  },
}
