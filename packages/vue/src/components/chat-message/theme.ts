export default {
  slots: {
    base: 'h-chat-message',
    author: '',
    leading: 'h-chat-message__leading',
    avatar: 'h-chat-message__avatar',
    icon: 'h-chat-message__icon',
    body: 'h-chat-message__body',
    content: 'h-chat-message__content',
    text: 'h-chat-message__text',
    sources: 'h-chat-message__sources',
    footer: 'h-chat-message__footer',
  },
  variants: {
    variant: {
      primary: { base: 'h-chat-message--primary' },
      secondary: { base: 'h-chat-message--secondary' },
      soft: { base: 'h-chat-message--soft' },
      outline: { base: 'h-chat-message--outline' },
      tertiary: {},
    },
    color: {
      default: {},
      accent: { base: 'h-chat-message--accent' },
      success: { base: 'h-chat-message--success' },
      warning: { base: 'h-chat-message--warning' },
      danger: { base: 'h-chat-message--danger' },
    },
    side: {
      start: {},
      end: { base: 'h-chat-message--end' },
    },
    compact: {
      true: { base: 'h-chat-message--compact' },
      false: {},
    },
  },
  defaultVariants: {
    variant: 'tertiary',
    color: 'default',
    side: 'start',
    compact: false,
  },
}
