import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import ChatConversation from '@/components/chat-conversation/ChatConversation.vue'

describe('ChatConversation theme', () => {
  it('maps the parts to BEM classes over the markup classes', () => {
    const wrapper = mount(ChatConversation, { slots: { footer: 'Composer' } })

    expect(wrapper.classes()).toEqual([
      'h-chat-conversation',
      'overflow-y-auto',
      '[scroll-padding-bottom:var(--chat-conversation-footer,0px)]',
    ])

    expect(wrapper.get('[data-slot=chat-conversation-content]').classes()).toEqual([
      'h-chat-conversation__content',
    ])

    expect(wrapper.get('[data-slot=chat-conversation-footer]').classes()).toEqual([
      'h-chat-conversation__footer',
      'sticky',
      'bottom-0',
    ])

    expect(wrapper.get('[data-slot=chat-conversation-scroll-button]').classes()).toContain(
      'h-chat-conversation__scroll-button',
    )
  })

  it('hides the scroll button container while the log is at the bottom', () => {
    const wrapper = mount(ChatConversation)
    const container = wrapper.get('[data-slot=chat-conversation-scroll-button-container]')

    expect(container.classes()).toEqual(
      expect.arrayContaining([
        'h-chat-conversation__scroll-button-container',
        'invisible',
        'pointer-events-none',
      ]),
    )

    expect(container.attributes()).toHaveProperty('inert')
  })
})
