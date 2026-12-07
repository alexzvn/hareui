import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import ChatMessage from '@/components/chat-message/ChatMessage.vue'

describe('ChatMessage theme', () => {
  it('adds no modifier for an assistant message, the default tertiary start side', () => {
    const wrapper = mount(ChatMessage, { props: { parts: [{ type: 'text', text: 'Hi' }] } })

    expect(wrapper.classes()).toEqual(['h-chat-message'])
    expect(wrapper.get('[data-slot=chat-message-body]').classes()).toEqual(['h-chat-message__body'])

    expect(wrapper.get('[data-slot=chat-message-content]').classes()).toEqual([
      'h-chat-message__content',
    ])

    expect(wrapper.get('[data-slot=chat-message-text]').classes()).toEqual(['h-chat-message__text'])
  })

  it('applies the variant, colour, side and compact modifiers', () => {
    const wrapper = mount(ChatMessage, {
      props: { variant: 'primary', color: 'success', side: 'end', compact: true, parts: [] },
    })

    expect(wrapper.classes()).toEqual([
      'h-chat-message',
      'h-chat-message--primary',
      'h-chat-message--success',
      'h-chat-message--end',
      'h-chat-message--compact',
    ])
  })

  it('makes a user message a secondary bubble on the end side', () => {
    const wrapper = mount(ChatMessage, { props: { role: 'user', parts: [] } })

    expect(wrapper.classes()).toEqual([
      'h-chat-message',
      'h-chat-message--secondary',
      'h-chat-message--end',
    ])
  })

  it('styles the avatar, its icon and the actions with element classes', () => {
    const wrapper = mount(ChatMessage, {
      props: { icon: 'i-sparkles', actions: [{ kind: 'copy' }], parts: [] },
    })

    expect(wrapper.get('[data-slot=chat-message-leading]').classes()).toEqual([
      'h-chat-message__leading',
    ])

    expect(wrapper.get('.h-avatar').classes()).toContain('h-chat-message__avatar')

    expect(wrapper.get('[data-slot=chat-message-footer]').classes()).toEqual([
      'h-chat-message__footer',
    ])
  })
})
