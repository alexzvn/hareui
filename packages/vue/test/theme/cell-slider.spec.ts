import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import CellSlider from '@/components/cell-slider/CellSlider.vue'

describe('CellSlider theme', () => {
  it('layers its classes over the Slider slot classes', () => {
    const wrapper = mount(CellSlider, { props: { label: 'Volume', defaultValue: 30 } })

    expect(wrapper.classes()).toEqual(expect.arrayContaining(['h-slider', 'h-cell-slider']))
    expect(wrapper.classes()).not.toContain('h-cell-slider--secondary')

    for (const part of ['track', 'fill', 'thumb', 'output']) {
      expect(wrapper.get(`[data-slot=slider-${part}]`).classes()).toEqual(
        expect.arrayContaining([`h-slider__${part}`, `h-cell-slider__${part}`]),
      )
    }
  })

  it('maps the secondary variant to a root modifier', () => {
    const wrapper = mount(CellSlider, { props: { label: 'Volume', variant: 'secondary' } })

    expect(wrapper.classes()).toContain('h-cell-slider--secondary')
  })
})
