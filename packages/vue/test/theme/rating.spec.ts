import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import Rating from '@/components/rating/Rating.vue'

describe('Rating theme', () => {
  it('adds no modifier for the defaults', () => {
    const wrapper = mount(Rating)

    expect(wrapper.classes()).toEqual(['h-rating'])
    expect(wrapper.get('[data-slot=rating-items]').classes()).toEqual(['h-rating__items'])
    expect(wrapper.get('[data-slot=rating-item]').classes()).toEqual(['h-rating__item', 'relative'])
    expect(wrapper.get('[data-slot=rating-icon]').classes()).toEqual(['h-rating__icon'])

    expect(wrapper.get('[data-slot=rating-step]').classes()).toEqual([
      'h-rating__step',
      'absolute',
      'inset-y-0',
      'start-0',
    ])
  })

  it('maps color, size, orientation, readonly and disabled to root modifiers', () => {
    const wrapper = mount(Rating, {
      props: {
        color: 'danger',
        size: 'lg',
        orientation: 'vertical',
        readonly: true,
        disabled: true,
      },
    })

    expect(wrapper.classes()).toEqual([
      'h-rating',
      'h-rating--danger',
      'h-rating--lg',
      'h-rating--vertical',
      'h-rating--readonly',
      'h-rating--disabled',
    ])
  })

  it('puts the fill slot on the partial overlay', () => {
    const wrapper = mount(Rating, { props: { defaultValue: 1.5, step: 0.5 } })

    expect(wrapper.get('[data-slot=rating-fill]').classes()).toContain('h-rating__fill')
  })
})
