export default {
  slots: {
    root: 'h-carousel',
    wrapper: 'h-carousel__wrapper',
    viewport: '',
    container: '',
    item: 'h-carousel__item',
    prev: 'absolute disabled:opacity-100!',
    next: 'absolute disabled:opacity-100!',
    controls: 'h-carousel__controls',
    dots: 'h-carousel__dots',
    dot: 'h-carousel__dot',
    thumbnails: 'h-carousel__thumbnails',
    thumbnail: 'h-carousel__thumbnail',
  },
  variants: {
    orientation: {
      horizontal: {
        prev: 'rtl:[&_svg]:-scale-x-100',
        next: 'rtl:[&_svg]:-scale-x-100',
      },
      vertical: {
        prev: '[&_svg]:rotate-90',
        next: '[&_svg]:rotate-90',
      },
    },
    type: {
      'in-place': {},
      modal: { root: 'h-carousel--modal' },
      miniatures: {
        root: 'h-carousel--miniatures',
        prev: 'relative shrink-0',
        next: 'relative shrink-0',
      },
    },
  },
  compoundVariants: [
    {
      orientation: 'horizontal',
      type: 'in-place',
      class: {
        prev: 'start-5 top-1/2 -translate-y-1/2',
        next: 'end-5 top-1/2 -translate-y-1/2',
      },
    },
    {
      orientation: 'horizontal',
      type: 'modal',
      class: {
        prev: '-start-15 top-1/2 -translate-y-1/2',
        next: '-end-15 top-1/2 -translate-y-1/2',
      },
    },
    {
      orientation: 'vertical',
      type: 'in-place',
      class: {
        prev: 'top-5 left-1/2 -translate-x-1/2',
        next: 'bottom-5 left-1/2 -translate-x-1/2',
      },
    },
    {
      orientation: 'vertical',
      type: 'modal',
      class: {
        prev: '-top-15 left-1/2 -translate-x-1/2',
        next: '-bottom-15 left-1/2 -translate-x-1/2',
      },
    },
  ],
  defaultVariants: {
    orientation: 'horizontal',
    type: 'in-place',
  },
}
