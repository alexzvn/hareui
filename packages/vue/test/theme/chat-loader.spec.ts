import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import ChatLoader from '@/components/chat-loader/ChatLoader.vue'

describe('ChatLoader theme', () => {
  it('adds no modifier for the default dots and size', () => {
    const wrapper = mount(ChatLoader)

    expect(wrapper.classes()).toEqual(['h-chat-loader'])
    expect(wrapper.get('[data-slot=chat-loader-dot]').classes()).toEqual(['h-chat-loader__dot'])
  })

  it('applies the variant and size modifiers', () => {
    expect(mount(ChatLoader, { props: { variant: 'pulse', size: 'sm' } }).classes()).toEqual([
      'h-chat-loader',
      'h-chat-loader--pulse',
      'h-chat-loader--sm',
    ])

    expect(mount(ChatLoader, { props: { variant: 'spinner', size: 'lg' } }).classes()).toEqual([
      'h-chat-loader',
      'h-chat-loader--spinner',
      'h-chat-loader--lg',
    ])
  })

  it('styles the skeleton parts with element classes', () => {
    const wrapper = mount(ChatLoader, { props: { variant: 'skeleton' } })

    expect(wrapper.classes()).toContain('h-chat-loader--skeleton')

    expect(wrapper.get('[data-slot=chat-loader-avatar]').classes()).toEqual([
      'h-chat-loader__avatar',
    ])

    expect(wrapper.get('[data-slot=chat-loader-bars]').classes()).toEqual(['h-chat-loader__bars'])
    expect(wrapper.get('[data-slot=chat-loader-bar]').classes()).toEqual(['h-chat-loader__bar'])
  })
})
