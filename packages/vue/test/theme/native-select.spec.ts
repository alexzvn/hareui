import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import NativeSelect from '@/components/native-select/NativeSelect.vue'

describe('NativeSelect theme', () => {
  it('maps the variant and fullWidth to modifiers', () => {
    const wrapper = mount(NativeSelect, { props: { variant: 'secondary', fullWidth: true } })

    expect(wrapper.classes()).toEqual(['h-native-select', 'h-native-select--full-width'])

    expect(wrapper.get('[data-slot=native-select-trigger]').classes()).toEqual([
      'h-native-select__trigger',
    ])

    expect(wrapper.get('select').classes()).toEqual([
      'h-native-select__select',
      'h-native-select__select--secondary',
    ])

    expect(wrapper.get('[data-slot=native-select-indicator]').classes()).toEqual([
      'h-native-select__indicator',
    ])
  })

  it('adds no modifier for the defaults and merges a `ui` override', () => {
    const wrapper = mount(NativeSelect, { props: { ui: { select: 'bg-danger' } } })

    expect(wrapper.classes()).toEqual(['h-native-select'])
    expect(wrapper.get('select').classes()).toEqual(['h-native-select__select', 'bg-danger'])
  })
})
