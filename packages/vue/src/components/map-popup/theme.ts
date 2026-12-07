export default {
  slots: {
    base: 'h-map-popup',
    close: 'h-map-popup__close',
  },
  variants: {
    closeButton: {
      true: { base: 'h-map-popup--close-button' },
    },
  },
}
