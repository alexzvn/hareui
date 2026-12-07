import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'

import type { NavigationMenuProps } from '@/components/navigation-menu/NavigationMenu.types'
import NavigationMenu from '@/components/navigation-menu/NavigationMenu.vue'

const mounted: { unmount: () => void }[] = []

afterEach(() => {
  mounted.splice(0).forEach((wrapper) => wrapper.unmount())
  document.body.innerHTML = ''
})

const mountMenu = (props: NavigationMenuProps) => {
  const wrapper = mount(NavigationMenu, { props, attachTo: document.body })
  mounted.push(wrapper)

  return wrapper
}

describe('NavigationMenu theme', () => {
  it('renders a string icon as a class on the leading icon span', () => {
    const menu = mountMenu({ items: [{ label: 'Inbox', icon: 'i-test-inbox' }] })
    expect(menu.get('[data-slot=linkLeadingIcon]').classes()).toContain('i-test-inbox')
  })

  it('maps the menu-wide variants to root modifiers', () => {
    const menu = mountMenu({
      color: 'accent',
      highlight: true,
      highlightColor: 'success',
      variant: 'link',
      items: [{ label: 'A', href: '#a' }],
    })

    expect(menu.get('[data-slot=root]').classes()).toEqual(
      expect.arrayContaining([
        'h-navigation-menu',
        'h-navigation-menu--horizontal',
        'h-navigation-menu--accent',
        'h-navigation-menu--highlight',
        'h-navigation-menu--highlight-success',
        'h-navigation-menu--link',
      ]),
    )
  })

  it('marks only the active item link as active', () => {
    const menu = mountMenu({
      items: [
        { label: 'A', href: '#a' },
        { label: 'B', href: '#b', active: true },
      ],
    })

    const [a, b] = menu.findAll('a')
    expect(b!.classes()).toContain('h-navigation-menu__link--active')
    expect(a!.classes()).not.toContain('h-navigation-menu__link--active')
  })

  it('merges `class` and per-item `ui` into the item link', () => {
    const menu = mountMenu({
      items: [{ label: 'A', href: '#a', class: 'item-class', ui: { link: 'item-ui' } }],
    })

    const link = menu.get('a')
    expect(link.classes()).toContain('item-class')
    expect(link.classes()).toContain('item-ui')
  })

  it('marks the active child of nested levels as active', async () => {
    const menu = mountMenu({
      orientation: 'vertical',
      highlight: true,
      items: [
        {
          label: 'Guide',
          defaultOpen: true,
          children: [{ label: 'Introduction', href: '#i', active: true }],
        },
      ],
    })

    await flushPromises()
    const child = menu.findAll('a').find((a) => a.text() === 'Introduction')!
    expect(child.classes()).toContain('h-navigation-menu__link--active')

    expect(child.element.closest('[data-slot=childList]')!.classList).toContain(
      'h-navigation-menu__child-list',
    )
  })

  it('marks the root as collapsed', () => {
    const menu = mountMenu({
      orientation: 'vertical',
      collapsed: true,
      items: [{ label: 'Home', icon: 'i-test-home', href: '#home' }],
    })

    expect(menu.get('[data-slot=root]').classes()).toContain('h-navigation-menu--collapsed')
  })

  it('marks a disabled link', () => {
    const menu = mountMenu({ items: [{ label: 'A', href: '#a', disabled: true }] })

    expect(menu.get('[data-slot=link]').classes()).toContain('h-navigation-menu__link--disabled')
  })

  it('gives the row, its link and its actions their classes', async () => {
    mountMenu({
      orientation: 'vertical',
      items: [{ label: 'Reports', href: '#reports', actions: [{ value: 'open', label: 'Open' }] }],
    })

    await flushPromises()
    const row = document.querySelector('[data-slot=linkRow]')!

    expect(row.classList).toContain('h-navigation-menu__link-row')
    expect(row.querySelector('[data-slot=link]')!.classList).toContain('h-navigation-menu__link')

    expect(row.querySelector('[data-slot=linkActions]')!.classList).toContain(
      'h-navigation-menu__link-actions',
    )
  })

  it('renders action entry icons, danger ones in red', async () => {
    mountMenu({
      orientation: 'vertical',
      items: [
        {
          label: 'Reports',
          href: '#r',
          actions: [
            { value: 'open', label: 'Open', icon: 'i-test-open' },
            { value: 'delete', label: 'Delete', icon: 'i-test-trash', variant: 'danger' },
          ],
        },
      ],
    })

    await flushPromises()
    document.querySelector<HTMLElement>('[aria-label="More actions for Reports"]')!.click()
    await flushPromises()
    const [open, trash] = [...document.querySelectorAll('[data-slot=linkActionsItemIcon]')]
    expect(open!.classList).toContain('i-test-open')
    expect(open!.classList).toContain('h-navigation-menu__link-actions-item-icon')
    expect(open!.classList).not.toContain('h-navigation-menu__link-actions-item-icon--danger')
    expect(trash!.classList).toContain('i-test-trash')
    expect(trash!.classList).toContain('h-navigation-menu__link-actions-item-icon--danger')
  })
})
