import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import NumberValue from '@/components/number-value/NumberValue.vue'

describe('NumberValue theme', () => {
  it('applies the BEM class to the root only', () => {
    const wrapper = mount(NumberValue, { props: { value: 1200 } })

    expect(wrapper.classes()).toEqual(['h-number-value'])
    expect(wrapper.get('[data-slot="number-value-value"]').classes()).toEqual([])
  })
})
