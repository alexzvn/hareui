import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'

import ActionBar from '@/components/action-bar/ActionBar.vue'

describe('ActionBar theme', () => {
  it('stacks the sections in a vertical bar', () => {
    const wrapper = mount(ActionBar, {
      props: { open: true, orientation: 'vertical' },
      slots: { prefix: () => h('span', '3 selected'), default: () => h('button', 'Archive') },
      attachTo: document.body,
    })

    expect(wrapper.get('[data-slot=action-bar]').classes()).toEqual(['h-action-bar'])
    expect(wrapper.get('[role=toolbar]').classes()).toContain('h-action-bar__toolbar')

    expect(wrapper.get('[data-slot=action-bar-prefix]').classes()).toEqual([
      'h-action-bar__prefix',
      'h-action-bar__prefix--vertical',
    ])

    expect(wrapper.get('[data-slot=action-bar-content]').classes()).toEqual([
      'h-action-bar__content',
      'h-action-bar__content--vertical',
    ])

    wrapper.unmount()
  })
})
