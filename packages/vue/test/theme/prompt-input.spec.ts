import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import PromptInput from '@/components/prompt-input/PromptInput.vue'

describe('PromptInput theme', () => {
  it('maps the parts to BEM classes, with no modifier for the defaults', () => {
    const wrapper = mount(PromptInput, { props: { queue: [{ text: 'Later' }] } })

    expect(wrapper.classes()).toEqual(['h-prompt-input'])

    expect(wrapper.get('[data-slot=prompt-input-shell]').classes()).toEqual([
      'h-prompt-input__shell',
    ])

    expect(wrapper.get('[data-slot=prompt-input-textarea]').classes()).toEqual([
      'h-prompt-input__textarea',
    ])

    expect(wrapper.get('[data-slot=prompt-input-queue-item]').classes()).toEqual([
      'h-prompt-input__queue-item',
    ])
  })

  it('puts the variant, size, layout and state modifiers on the root', () => {
    const wrapper = mount(PromptInput, {
      props: {
        variant: 'secondary',
        size: 'lg',
        layout: 'inline',
        queueActions: 'always',
        disabled: true,
      },
    })

    expect(wrapper.classes()).toEqual([
      'h-prompt-input',
      'h-prompt-input--secondary',
      'h-prompt-input--lg',
      'h-prompt-input--inline',
      'h-prompt-input--queue-actions-always',
      'h-prompt-input--disabled',
    ])
  })

  it('marks the attach and send buttons', () => {
    const wrapper = mount(PromptInput, { props: { files: [] } })

    expect(wrapper.get('[data-slot=prompt-input-action]').classes()).toContain(
      'h-prompt-input__action',
    )

    expect(wrapper.get('[data-slot=prompt-input-send]').classes()).toContain('h-prompt-input__send')
  })
})
