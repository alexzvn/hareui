import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import ChatAttachment from '@/components/chat-attachment/ChatAttachment.vue'
import ChatAttachmentGroup from '@/components/chat-attachment/ChatAttachmentGroup.vue'

describe('ChatAttachment theme', () => {
  it('adds no modifier for an idle file card', () => {
    const wrapper = mount(ChatAttachment, {
      props: { name: 'notes.txt', type: 'text/plain', removable: true },
    })

    expect(wrapper.classes()).toEqual(['h-chat-attachment', 'relative'])

    expect(wrapper.get('[data-slot=chat-attachment-preview]').classes()).toEqual([
      'h-chat-attachment__preview',
    ])

    expect(wrapper.get('[data-slot=chat-attachment-icon]').classes()).toEqual([
      'h-chat-attachment__icon',
    ])

    expect(wrapper.get('[data-slot=chat-attachment-name]').classes()).toEqual([
      'h-chat-attachment__name',
    ])

    expect(wrapper.get('[data-slot=chat-attachment-remove]').classes()).toEqual([
      'h-chat-attachment__remove',
    ])
  })

  it('applies the media and error modifiers', () => {
    const wrapper = mount(ChatAttachment, {
      props: {
        name: 'a.png',
        type: 'image/png',
        url: 'https://example.com/a.png',
        status: 'error',
      },
    })

    expect(wrapper.classes()).toEqual([
      'h-chat-attachment',
      'h-chat-attachment--media',
      'h-chat-attachment--error',
      'relative',
    ])

    expect(wrapper.get('[data-slot=chat-attachment-error]').classes()).toEqual([
      'h-chat-attachment__overlay',
      'absolute',
      'inset-0',
    ])
  })

  it('styles the group with the block class and keeps its live region hidden', () => {
    const wrapper = mount(ChatAttachmentGroup, { props: { items: [{ name: 'notes.txt' }] } })

    expect(wrapper.classes()).toEqual(['h-chat-attachment-group'])
    expect(wrapper.get('[data-slot=chat-attachment-group-live]').classes()).toEqual(['sr-only'])
  })
})
