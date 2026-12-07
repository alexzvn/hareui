import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import CellSelect from '@/components/cell-select/CellSelect.vue'

const items = [{ value: 'dark', label: 'Dark' }]

describe('CellSelect theme', () => {
  it('layers its classes over the Select slot classes', () => {
    const wrapper = mount(CellSelect, { props: { items, label: 'Theme', defaultValue: 'dark' } })

    expect(wrapper.get('[data-slot=select-trigger]').classes()).toEqual(
      expect.arrayContaining(['h-select__trigger', 'h-cell-select__trigger']),
    )

    expect(wrapper.get('[data-slot=select-trigger]').classes()).not.toContain(
      'h-cell-select__trigger--secondary',
    )

    expect(wrapper.get('[data-slot=cell-select-label]').classes()).toEqual(['h-cell-select__label'])

    expect(wrapper.get('[data-slot=select-value]').classes()).toEqual(
      expect.arrayContaining(['h-select__value', 'h-cell-select__value']),
    )

    expect(wrapper.get('[data-slot=select-indicator]').classes()).toEqual(
      expect.arrayContaining(['h-select__indicator', 'h-cell-select__indicator']),
    )
  })

  it('maps the secondary variant to a trigger modifier', () => {
    const wrapper = mount(CellSelect, { props: { items, label: 'Theme', variant: 'secondary' } })

    expect(wrapper.get('[data-slot=select-trigger]').classes()).toContain(
      'h-cell-select__trigger--secondary',
    )
  })
})
