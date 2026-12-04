import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import type { VNode } from 'vue'
import { defineComponent, h } from 'vue'

import DashboardNavbar from '@/components/dashboard-navbar/DashboardNavbar.vue'
import DashboardSidebarCollapse from '@/components/dashboard-sidebar-collapse/DashboardSidebarCollapse.vue'
import DashboardSidebarToggle from '@/components/dashboard-sidebar-toggle/DashboardSidebarToggle.vue'
import { createDashboardSidebarState, provideDashboardContext } from '@/composables/useDashboard'

// Provides the dashboard context the way DashboardGroup does, without depending on the group.
const mountInDashboard = (render: () => VNode) => {
  const left = createDashboardSidebarState()
  const right = createDashboardSidebarState()
  const Harness = defineComponent({
    setup() {
      provideDashboardContext({
        storage: 'local',
        storageKey: 'test',
        persistent: false,
        unit: 'rem',
        sidebarOpen: left.open,
        toggleSidebar: left.toggle,
        sidebarCollapsed: left.collapsed,
        collapseSidebar: left.collapse,
        sidebars: { left, right },
      })

      return render
    },
  })

  return mount(Harness)
}

describe('DashboardSidebarToggle theme', () => {
  it('applies the BEM class over the Button classes', () => {
    const wrapper = mountInDashboard(() => h(DashboardSidebarToggle))
    expect(wrapper.get('[data-slot=dashboard-sidebar-toggle]').classes()).toEqual(
      expect.arrayContaining(['h-button', 'h-dashboard-sidebar-toggle']),
    )
  })
})

describe('DashboardSidebarCollapse theme', () => {
  it('applies the BEM class over the Button classes', () => {
    const wrapper = mountInDashboard(() => h(DashboardSidebarCollapse))
    expect(wrapper.get('[data-slot=dashboard-sidebar-collapse]').classes()).toEqual(
      expect.arrayContaining(['h-button', 'h-dashboard-sidebar-collapse']),
    )
  })
})

describe('DashboardNavbar theme', () => {
  it('applies the BEM classes, the toggle side as a modifier', () => {
    const left = mountInDashboard(() => h(DashboardNavbar, { title: 'Inbox' }))
    expect(left.get('[data-slot=dashboard-navbar]').classes()).toEqual(['h-dashboard-navbar'])

    expect(left.get('[data-slot=dashboard-navbar-left]').classes()).toEqual([
      'h-dashboard-navbar__left',
    ])

    expect(left.get('[data-slot=dashboard-navbar-title]').classes()).toEqual([
      'h-dashboard-navbar__title',
    ])

    expect(left.get('[data-slot=dashboard-navbar-right]').classes()).toEqual([
      'h-dashboard-navbar__right',
    ])

    const leftToggle = left.get('[data-slot=dashboard-navbar-toggle]').classes()
    expect(leftToggle).toContain('h-dashboard-navbar__toggle')
    expect(leftToggle).not.toContain('h-dashboard-navbar__toggle--right')

    const right = mountInDashboard(() => h(DashboardNavbar, { toggleSide: 'right' }))

    expect(right.get('[data-slot=dashboard-navbar-toggle]').classes()).toEqual(
      expect.arrayContaining(['h-dashboard-navbar__toggle', 'h-dashboard-navbar__toggle--right']),
    )
  })

  it('forwards an object toggle class to the button, keeping the toggle classes', () => {
    const custom = mountInDashboard(() =>
      h(DashboardNavbar, { toggle: { variant: 'secondary', class: 'rounded-full ms-0' } }),
    ).get('[data-slot=dashboard-navbar-toggle]')

    expect(custom.classes()).toEqual(
      expect.arrayContaining([
        'h-dashboard-sidebar-toggle',
        'h-dashboard-navbar__toggle',
        'rounded-full',
        'ms-0',
      ]),
    )
  })
})
