import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'

import DashboardGroup from '@/components/dashboard-group/DashboardGroup.vue'
import DashboardResizeHandle from '@/components/dashboard-resize-handle/DashboardResizeHandle.vue'
import DashboardSidebar from '@/components/dashboard-sidebar/DashboardSidebar.vue'

const mountSidebar = (props: Record<string, unknown> = {}) =>
  mount(DashboardGroup, {
    props: { storageKey: 'theme', persistent: false },
    slots: {
      default: () =>
        h(
          DashboardSidebar,
          { id: 'main', resizable: true, ...props },
          { header: () => 'Brand', default: () => 'Body', footer: () => 'User' },
        ),
    },
  })

describe('DashboardSidebar theme', () => {
  it('applies the BEM classes, the width in the markup', () => {
    const wrapper = mountSidebar()
    expect(wrapper.get('[data-slot=dashboard-sidebar]').classes()).toEqual([
      'h-dashboard-sidebar',
      'w-[max(var(--width),3rem)]',
    ])

    expect(wrapper.get('[data-slot=dashboard-sidebar-header]').classes()).toEqual([
      'h-dashboard-sidebar__header',
    ])

    expect(wrapper.get('[data-slot=dashboard-sidebar-body]').classes()).toEqual([
      'h-dashboard-sidebar__body',
    ])

    expect(wrapper.get('[data-slot=dashboard-sidebar-footer]').classes()).toEqual([
      'h-dashboard-sidebar__footer',
    ])
  })

  it('adds the side modifier on the right', () => {
    const wrapper = mountSidebar({ side: 'right' })
    expect(wrapper.get('[data-slot=dashboard-sidebar]').classes()).toContain(
      'h-dashboard-sidebar--right',
    )
  })

  it('lets ui.root replace the markup width (the off-canvas recipe)', () => {
    const wrapper = mountSidebar({ ui: { root: 'w-(--width) overflow-hidden' } })
    const classes = wrapper.get('[data-slot=dashboard-sidebar]').classes()
    expect(classes).toEqual(expect.arrayContaining(['w-(--width)', 'overflow-hidden']))
    expect(classes).not.toContain('w-[max(var(--width),3rem)]')
  })
})

describe('DashboardResizeHandle theme', () => {
  it('applies the BEM class, the hit area and drag guards in the markup', () => {
    expect(mount(DashboardResizeHandle).classes()).toEqual(
      expect.arrayContaining([
        'h-dashboard-resize-handle',
        'touch-none',
        'select-none',
        'before:-inset-x-1',
      ]),
    )
  })
})
