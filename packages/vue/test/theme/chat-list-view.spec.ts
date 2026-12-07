import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'

import type { ChatListViewItem } from '@/components/chat-list-view'
import ChatListView from '@/components/chat-list-view/ChatListView.vue'

const items: ChatListViewItem[] = [
  {
    value: 'lisbon',
    label: 'Weekend in Lisbon',
    description: 'Book the tram tour',
    meta: '2h ago',
  },
]

const mountList = (props: Record<string, unknown> = {}) =>
  mount(ChatListView, {
    props: { items, ariaLabel: 'Recent chats', ...props },
    attachTo: document.body,
  })

afterEach(() => {
  document.body.innerHTML = ''
})

describe('ChatListView theme', () => {
  it('styles the row text with element classes', () => {
    const wrapper = mountList()
    const slot = (name: string) => wrapper.get(`[data-slot=chat-list-view-${name}]`).classes()

    expect(slot('text')).toEqual(['h-chat-list-view__text'])
    expect(slot('title')).toEqual(['h-chat-list-view__title'])
    expect(slot('preview')).toEqual(['h-chat-list-view__preview'])
    expect(slot('meta')).toEqual(['h-chat-list-view__meta'])
  })
})
