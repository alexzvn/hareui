import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import ChatTool from '@/components/chat-tool/ChatTool.vue'
import ChatToolGroup from '@/components/chat-tool/ChatToolGroup.vue'

describe('ChatTool theme', () => {
  it('adds no modifier for the default output-available state', () => {
    const wrapper = mount(ChatTool, { props: { toolName: 'search', output: { ok: true } } })

    expect(wrapper.classes()).toEqual(['h-disclosure', 'h-chat-tool'])

    expect(wrapper.get('[data-slot=chat-tool-trigger]').classes()).toEqual(['h-chat-tool__trigger'])

    expect(wrapper.get('[data-slot=chat-tool-status]').classes()).toEqual(['h-chat-tool__status'])
  })

  it('applies the state modifier', () => {
    const wrapper = mount(ChatTool, { props: { toolName: 'search', state: 'output-error' } })

    expect(wrapper.classes()).toContain('h-chat-tool--output-error')
  })

  it('colours the JSON tokens with element classes', () => {
    const wrapper = mount(ChatTool, {
      props: { toolName: 'search', output: { query: 'vue', count: 2 }, defaultOpen: true },
    })

    const code = wrapper.get('[data-slot=chat-tool-output] code')

    expect(code.find('.h-chat-tool__json-key').text()).toBe('"query"')
    expect(code.find('.h-chat-tool__json-string').text()).toBe('"vue"')
    expect(code.find('.h-chat-tool__json-number').text()).toBe('2')
    expect(code.find('.h-chat-tool__json-punctuation').exists()).toBe(true)
  })

  it('styles the group with its own block', () => {
    const wrapper = mount(ChatToolGroup, {
      props: { parts: [{ type: 'tool-search', toolCallId: 'call-1', state: 'output-available' }] },
    })

    expect(wrapper.classes()).toContain('h-chat-tool-group')

    expect(wrapper.get('[data-slot=chat-tool-group-trigger]').classes()).toEqual([
      'h-chat-tool-group__trigger',
    ])
  })
})
