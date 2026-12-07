import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import InlineSelect from '@/components/inline-select/InlineSelect.vue'

const items = [{ value: 'cat', label: 'Cat' }]

describe('InlineSelect theme', () => {
  it('layers its classes over the Select slot classes', () => {
    const wrapper = mount(InlineSelect, { props: { items, defaultValue: 'cat' } })

    expect(wrapper.classes()).toEqual(expect.arrayContaining(['h-select', 'h-inline-select']))

    expect(wrapper.get('[data-slot=select-trigger]').classes()).toEqual(
      expect.arrayContaining(['h-select__trigger', 'h-inline-select__trigger']),
    )

    expect(wrapper.get('[data-slot=select-value]').classes()).toEqual(
      expect.arrayContaining(['h-select__value', 'h-inline-select__value']),
    )

    expect(wrapper.get('[data-slot=select-indicator]').classes()).toEqual(
      expect.arrayContaining(['h-select__indicator', 'h-inline-select__indicator']),
    )
  })

  it('merges a `ui` override into the Select trigger', () => {
    const wrapper = mount(InlineSelect, { props: { items, ui: { trigger: 'text-accent' } } })

    expect(wrapper.get('[data-slot=select-trigger]').classes()).toContain('text-accent')
  })
})
