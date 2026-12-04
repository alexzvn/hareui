import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { h } from 'vue'

import { Carousel } from '@/components/carousel'
import type { CarouselItem, CarouselProps } from '@/components/carousel'

afterEach(() => {
  document.body.innerHTML = ''
})

const render = (props: Partial<CarouselProps> = {}) =>
  mount(Carousel, {
    attachTo: document.body,
    props: { items: ['Harbor', 'Canyon'], 'aria-label': 'Places', ...props },
    slots: { default: ({ item }: { item: CarouselItem }) => h('span', String(item)) },
  })

describe('Carousel theme', () => {
  it('adds no modifier for the default `in-place` type', () => {
    expect(render().classes()).toEqual(['h-carousel'])
  })

  it('applies the `modal` and `miniatures` modifiers', () => {
    expect(render({ type: 'modal' }).classes()).toContain('h-carousel--modal')
    expect(render({ type: 'miniatures' }).classes()).toContain('h-carousel--miniatures')
  })

  it('styles the slides and thumbnails with element classes', () => {
    const wrapper = render({ thumbnails: true })
    const slot = (name: string) => wrapper.get(`[data-slot=carousel-${name}]`).classes()

    expect(slot('wrapper')).toEqual(['h-carousel__wrapper'])
    expect(slot('item')).toContain('h-carousel__item')
    expect(slot('controls')).toEqual(['h-carousel__controls'])
    expect(slot('thumbnails')).toContain('h-carousel__thumbnails')
    expect(slot('thumbnail')).toEqual(['h-carousel__thumbnail'])
  })

  it('positions the arrows with utilities on the Button', () => {
    const wrapper = render({ arrows: true })

    expect(wrapper.get('[data-slot=carousel-prev]').classes()).toEqual(
      expect.arrayContaining(['absolute', 'start-5', 'top-1/2']),
    )

    expect(wrapper.get('[data-slot=carousel-next]').classes()).toEqual(
      expect.arrayContaining(['absolute', 'end-5', 'top-1/2']),
    )
  })
})
