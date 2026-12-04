import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import Marquee from '@/components/marquee/Marquee.vue'

const firstCopy = (root: Element) => root.querySelector('[data-slot="marquee-content"]')!

describe('Marquee theme', () => {
  it('applies the horizontal and overlay modifiers by default', () => {
    const wrapper = mount(Marquee)

    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['h-marquee', 'h-marquee--horizontal', 'h-marquee--overlay']),
    )

    expect(firstCopy(wrapper.element).classList.value).toBe('h-marquee__content')
  })

  it('applies the vertical, pause-on-hover and reverse modifiers', () => {
    const props = {
      orientation: 'vertical',
      pauseOnHover: true,
      reverse: true,
      overlay: false,
    } as const

    const classes = mount(Marquee, { props }).classes()

    expect(classes).toEqual(
      expect.arrayContaining([
        'h-marquee--vertical',
        'h-marquee--pause-on-hover',
        'h-marquee--reverse',
      ]),
    )

    expect(classes).not.toContain('h-marquee--overlay')
  })

  it('clips only the horizontal axis when horizontal', () => {
    const classes = mount(Marquee).classes()

    expect(classes).toEqual(expect.arrayContaining(['overflow-x-clip', 'contain-inline-size']))
    expect(classes).not.toContain('overflow-hidden')
  })

  it('clips only the vertical axis when vertical', () => {
    const classes = mount(Marquee, { props: { orientation: 'vertical' } }).classes()

    expect(classes).toContain('overflow-y-clip')
    expect(classes).not.toContain('overflow-hidden')
  })
})
