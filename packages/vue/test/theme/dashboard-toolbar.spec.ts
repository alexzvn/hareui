import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'

import DashboardToolbar from '@/components/dashboard-toolbar/DashboardToolbar.vue'

describe('DashboardToolbar theme', () => {
  it('applies the BEM classes to every part', () => {
    const wrapper = mount(DashboardToolbar, {
      slots: { left: () => h('span', 'Left'), right: () => h('span', 'Right') },
    })

    expect(wrapper.classes()).toEqual(['h-dashboard-toolbar'])

    expect(wrapper.get('[data-slot="dashboard-toolbar-left"]').classes()).toEqual([
      'h-dashboard-toolbar__left',
    ])

    expect(wrapper.get('[data-slot="dashboard-toolbar-right"]').classes()).toEqual([
      'h-dashboard-toolbar__right',
    ])
  })
})
