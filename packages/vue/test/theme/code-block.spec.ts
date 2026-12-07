import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import CodeBlock from '@/components/code-block/CodeBlock.vue'

describe('CodeBlock theme', () => {
  it('without a header, the code stops short of the copy button', () => {
    const wrapper = mount(CodeBlock, { props: { code: 'const a = 1', hideHeader: true } })

    expect(wrapper.get('[data-slot=code-block-code]').classes()).toContain(
      'h-code-block__code--clear-copy',
    )
  })

  it('with a header, the code keeps its full width', () => {
    const wrapper = mount(CodeBlock, { props: { code: 'const a = 1' } })

    expect(wrapper.get('[data-slot=code-block-code]').classes()).not.toContain(
      'h-code-block__code--clear-copy',
    )
  })

  it('keeps the header clear of the copy button', () => {
    const wrapper = mount(CodeBlock, { props: { code: 'const a = 1' } })

    expect(wrapper.get('[data-slot=code-block-header]').classes()).toContain(
      'h-code-block__header--copy',
    )
  })

  it('shows the filename in its own case', () => {
    const wrapper = mount(CodeBlock, { props: { code: 'const a = 1', filename: 'a.ts' } })

    expect(wrapper.get('[data-slot=code-block-label]').classes()).toContain(
      'h-code-block__label--filename',
    )
  })

  it('hides the check icon until the code is copied', () => {
    const wrapper = mount(CodeBlock, { props: { code: 'const a = 1' } })

    expect(wrapper.find('.h-code-block__check-icon--hidden').exists()).toBe(true)
    expect(wrapper.find('.h-code-block__copy-icon--hidden').exists()).toBe(false)
  })
})
