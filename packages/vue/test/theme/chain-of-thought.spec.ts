import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import ChainOfThought from '@/components/chain-of-thought/ChainOfThought.vue'

describe('ChainOfThought theme', () => {
  it('adds no modifier when not streaming', () => {
    const wrapper = mount(ChainOfThought, { props: { text: 'Plan' } })

    expect(wrapper.classes()).toContain('h-chain-of-thought')
    expect(wrapper.classes()).not.toContain('h-chain-of-thought--streaming')

    expect(wrapper.get('[data-slot=chain-of-thought-trigger]').classes()).toEqual([
      'h-chain-of-thought__trigger',
    ])
  })

  it('applies the streaming modifier', () => {
    const wrapper = mount(ChainOfThought, { props: { text: 'Plan', streaming: true } })

    expect(wrapper.classes()).toContain('h-chain-of-thought--streaming')
  })

  it('marks a pending step and keeps each step status hidden', () => {
    const wrapper = mount(ChainOfThought, {
      props: {
        defaultOpen: true,
        steps: [
          { label: 'Read', status: 'done' },
          { label: 'Write', status: 'pending' },
        ],
      },
    })

    const steps = wrapper.findAll('[data-slot=chain-of-thought-step]')

    expect(steps[0]!.classes()).toEqual(['h-chain-of-thought__step'])

    expect(steps[1]!.classes()).toEqual([
      'h-chain-of-thought__step',
      'h-chain-of-thought__step--pending',
    ])

    expect(steps[0]!.get('[data-slot=chain-of-thought-step-status]').classes()).toEqual(['sr-only'])
  })
})
