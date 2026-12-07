import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import ChatMessageActions from '@/components/chat-message-actions/ChatMessageActions.vue'

describe('ChatMessageActions theme', () => {
  it('styles the row, the buttons and their icons with element classes', () => {
    const wrapper = mount(ChatMessageActions, { props: { actions: [{ kind: 'copy' }] } })

    expect(wrapper.classes()).toEqual(['h-chat-message-actions'])

    const action = wrapper.get('[data-slot=chat-message-action]')

    expect(action.classes()).toContain('h-chat-message-actions__action')
    expect(action.get('svg').classes()).toEqual(['h-chat-message-actions__icon'])
    expect(wrapper.get('[role=status]').classes()).toEqual(['sr-only'])
  })
})
