import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import ChatSource from '@/components/chat-source/ChatSource.vue'
import ChatSources from '@/components/chat-source/ChatSources.vue'

describe('ChatSource theme', () => {
  it('adds no modifier to a chip without a link', () => {
    const wrapper = mount(ChatSource, { props: { title: 'Notes', type: 'document' } })

    expect(wrapper.classes()).toEqual(['h-chat-source'])

    expect(wrapper.get('[data-slot=chat-source-trigger]').classes()).toEqual([
      'h-chat-source__trigger',
    ])

    expect(wrapper.get('[data-slot=chat-source-icon]').classes()).toEqual(['h-chat-source__icon'])
    expect(wrapper.get('[data-slot=chat-source-title]').classes()).toEqual(['h-chat-source__title'])
  })

  it('marks a chip with a link and styles its initial', () => {
    const wrapper = mount(ChatSource, { props: { href: 'https://example.com/guide' } })

    expect(wrapper.classes()).toEqual(['h-chat-source', 'h-chat-source--link'])

    expect(wrapper.get('[data-slot=chat-source-icon]').classes()).toEqual([
      'h-chat-source__icon-fallback',
    ])
  })

  it('styles the ChatSources parts with element classes', () => {
    const wrapper = mount(ChatSources, {
      props: {
        sources: [{ href: 'https://example.com', favicon: 'https://example.com/icon.png' }],
        maxFavicons: 1,
      },
    })

    expect(wrapper.classes()).toContain('h-chat-sources')

    expect(wrapper.get('[data-slot=chat-sources-trigger]').classes()).toEqual([
      'h-chat-sources__trigger',
    ])

    expect(wrapper.get('[data-slot=chat-sources-favicons]').classes()).toEqual([
      'h-chat-sources__favicons',
    ])

    expect(wrapper.get('[data-slot=chat-sources-favicons] img').classes()).toEqual([
      'h-chat-sources__favicon',
    ])
  })
})
