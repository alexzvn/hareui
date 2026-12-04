import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'

import ScrollArea from '@/components/scroll-area/ScrollArea.vue'

let wrapper: ReturnType<typeof mount> | undefined

const mountArea = (props: Record<string, unknown> = {}) => {
  wrapper = mount(ScrollArea, {
    props: { items: ['Ash', 'Birch'], ...props } as never,
    slots: { default: (({ item }: { item: string }) => item) as never },
    attachTo: document.body,
  })

  return wrapper
}

const viewport = () => wrapper!.get('[data-slot=viewport]')

afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
})

describe('ScrollArea theme', () => {
  it('applies the BEM classes, the overflow in the markup', () => {
    mountArea()
    expect(wrapper!.classes()).toEqual(['h-scroll-area', 'overflow-x-hidden', 'overflow-y-auto'])
    expect(viewport().classes()).toEqual(['h-scroll-area__viewport'])
    expect(wrapper!.get('[data-slot=item]').classes()).toEqual([])
  })

  it('adds the horizontal modifier and scrolls along x', () => {
    mountArea({ orientation: 'horizontal' })
    expect(wrapper!.classes()).toEqual(['h-scroll-area', 'overflow-x-auto', 'overflow-y-hidden'])

    expect(viewport().classes()).toEqual([
      'h-scroll-area__viewport',
      'h-scroll-area__viewport--horizontal',
    ])
  })

  it('leaves the scrolling to an external scroll element', () => {
    mountArea({ virtualize: { getScrollElement: () => document.body } })
    expect(wrapper!.classes()).toEqual(['h-scroll-area', 'overflow-visible'])
  })

  it('lets a ui.viewport utility join the BEM class', () => {
    mountArea({ ui: { viewport: 'gap-2' } })
    expect(viewport().classes()).toEqual(['h-scroll-area__viewport', 'gap-2'])
  })
})
