import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import type { SidebarProps } from '@/components/sidebar/Sidebar.types'
import Sidebar from '@/components/sidebar/Sidebar.vue'

beforeEach(() => {
  vi.spyOn(window, 'matchMedia').mockImplementation(
    (query: string) =>
      ({
        matches: true,
        media: query,
        addEventListener: () => {},
        removeEventListener: () => {},
      }) as unknown as MediaQueryList,
  )
})

afterEach(() => {
  vi.restoreAllMocks()
  document.body.innerHTML = ''
})

const part = (slot: string) => document.querySelector<HTMLElement>(`[data-slot=${slot}]`)!

const mountSidebar = async (props: SidebarProps & { open?: boolean } = {}) => {
  mount(Sidebar, {
    props: { title: 'Atlas', close: true, ...props },
    slots: { default: () => 'Links', actions: () => 'Actions', footer: () => 'Account' },
    attachTo: document.body,
  })

  await flushPromises()
}

describe('Sidebar theme', () => {
  it('applies the BEM classes, the dock breakpoint and rail hit area in the markup', async () => {
    await mountSidebar({ rail: true })
    expect([...part('sidebar').classList]).toEqual(['h-sidebar', 'hidden', 'md:flex'])
    expect([...part('sidebar-container').classList]).toEqual(['h-sidebar__container'])
    expect([...part('sidebar-header').classList]).toEqual(['h-sidebar__header'])
    expect([...part('sidebar-wrapper').classList]).toEqual(['h-sidebar__wrapper'])
    expect([...part('sidebar-title').classList]).toEqual(['h-sidebar__title'])
    expect([...part('sidebar-actions').classList]).toEqual(['h-sidebar__actions'])
    expect(part('sidebar-close').classList).toContain('h-sidebar__close')
    expect(part('sidebar-body').classList).toContain('h-sidebar__body')
    expect([...part('sidebar-footer').classList]).toEqual(['h-sidebar__footer'])

    expect([...part('sidebar-rail').classList]).toEqual([
      'h-sidebar__rail',
      'absolute',
      'inset-y-0',
      'z-10',
      'w-4',
      '-end-0.5',
    ])
  })

  it('adds the variant, collapsible, side and transition modifiers', async () => {
    await mountSidebar({
      variant: 'floating',
      collapsible: 'icon',
      side: 'right',
      transition: false,
      rail: true,
    })

    expect([...part('sidebar').classList]).toEqual([
      'h-sidebar',
      'h-sidebar--floating',
      'h-sidebar--icon',
      'h-sidebar--right',
      'h-sidebar--transition-false',
      'hidden',
      'md:flex',
    ])

    expect(part('sidebar-header').classList).toContain('h-sidebar__header--transition-false')
    expect(part('sidebar-body').classList).toContain('h-sidebar__body--transition-false')
    expect(part('sidebar-footer').classList).toContain('h-sidebar__footer--transition-false')
    expect(part('sidebar-rail').classList).toContain('-start-0.5')
  })

  it('follows the breakpoint prop and stays inline with collapsible none', async () => {
    await mountSidebar({ breakpoint: 'lg' })
    expect(part('sidebar').classList).toContain('lg:flex')

    document.body.innerHTML = ''
    await mountSidebar({ collapsible: 'none' })
    expect([...part('sidebar').classList]).toEqual(['h-sidebar', 'h-sidebar--none'])
  })

  it('hides the collapsed parts in the markup', async () => {
    await mountSidebar({ open: false })
    expect(part('sidebar-container').classList).toContain('invisible')

    document.body.innerHTML = ''
    await mountSidebar({ collapsible: 'icon', open: false })
    expect(part('sidebar-container').classList).not.toContain('invisible')
    expect(part('sidebar-wrapper').classList).toContain('hidden')
    expect(part('sidebar-actions').classList).toContain('hidden')
  })
})
