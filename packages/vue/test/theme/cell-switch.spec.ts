import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import CellSwitch from '@/components/cell-switch/CellSwitch.vue'

describe('CellSwitch theme', () => {
  it('layers its classes over the Switch slot classes', () => {
    const wrapper = mount(CellSwitch, { props: { label: 'Wi-Fi' } })

    expect(wrapper.classes()).toEqual(expect.arrayContaining(['h-switch', 'h-cell-switch']))
    expect(wrapper.classes()).not.toContain('h-cell-switch--secondary')

    expect(wrapper.get('[data-slot=switch-content]').classes()).toEqual(
      expect.arrayContaining(['h-switch__content', 'h-cell-switch__trigger']),
    )

    expect(wrapper.get('[data-slot=switch-control]').classes()).toEqual(
      expect.arrayContaining(['h-switch__control', 'h-cell-switch__control']),
    )

    expect(wrapper.get('[data-slot=cell-switch-label]').classes()).toEqual(['h-cell-switch__label'])
  })

  it('maps the secondary variant to a root modifier', () => {
    const wrapper = mount(CellSwitch, { props: { label: 'Wi-Fi', variant: 'secondary' } })

    expect(wrapper.classes()).toContain('h-cell-switch--secondary')
  })
})
