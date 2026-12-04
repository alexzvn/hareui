import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import CellColorPicker from '@/components/cell-color-picker/CellColorPicker.vue'

describe('CellColorPicker theme', () => {
  it('layers its classes over the ColorPicker and ColorSwatch classes', () => {
    const wrapper = mount(CellColorPicker, { props: { label: 'Accent', defaultValue: '#0485F7' } })

    expect(wrapper.classes()).toEqual(['h-cell-color-picker'])

    expect(wrapper.get('[data-slot=color-picker-trigger]').classes()).toEqual(
      expect.arrayContaining(['h-color-picker__trigger', 'h-cell-color-picker__trigger']),
    )

    expect(wrapper.get('[data-slot=cell-color-picker-label]').classes()).toEqual([
      'h-cell-color-picker__label',
    ])

    expect(wrapper.get('[data-slot=cell-color-picker-value-display]').classes()).toEqual([
      'h-cell-color-picker__value-display',
    ])

    expect(wrapper.get('[data-slot=color-swatch]').classes()).toEqual(
      expect.arrayContaining(['h-color-swatch', 'h-cell-color-picker__swatch']),
    )
  })

  it('maps the secondary variant to a trigger modifier', () => {
    const wrapper = mount(CellColorPicker, { props: { label: 'Accent', variant: 'secondary' } })

    expect(wrapper.get('[data-slot=color-picker-trigger]').classes()).toContain(
      'h-cell-color-picker__trigger--secondary',
    )
  })
})
