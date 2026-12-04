import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import TextShimmer from '@/components/text-shimmer/TextShimmer.vue'

describe('TextShimmer theme', () => {
  it('applies the BEM classes and keeps the highlight copy over the text', () => {
    const wrapper = mount(TextShimmer, { props: { text: 'Thinking' } })

    expect(wrapper.classes()).toEqual(['h-text-shimmer', 'relative'])

    expect(wrapper.get('[data-slot="text-shimmer-text"]').classes()).toEqual([
      'h-text-shimmer__text',
    ])

    expect(wrapper.get('[data-slot="text-shimmer-highlight"]').classes()).toEqual([
      'h-text-shimmer__highlight',
      'pointer-events-none',
      'absolute',
      'inset-0',
      'select-none',
    ])
  })
})
