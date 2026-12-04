import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import type { SplitterProps } from '@/components/splitter'
import { Splitter } from '@/components/splitter'

const mountSplitter = (props: SplitterProps = {}) =>
  mount(Splitter, {
    props: { items: [{ defaultSize: 40 }, { defaultSize: 60 }], ...props },
  })

const classesOf = (wrapper: ReturnType<typeof mountSplitter>, slot: string) =>
  wrapper.get(`[data-slot=${slot}]`).classes()

describe('Splitter theme', () => {
  it('applies the BEM classes, the defaults with no modifier', () => {
    const wrapper = mountSplitter({ indicator: true })
    expect(classesOf(wrapper, 'splitter')).toEqual(['h-splitter'])
    expect(classesOf(wrapper, 'splitter-panel')).toEqual(['h-splitter__panel'])
    expect(classesOf(wrapper, 'splitter-handle')).toEqual(['h-splitter__handle'])
    expect(classesOf(wrapper, 'splitter-indicator')).toEqual(['h-splitter__indicator'])
  })

  it('maps orientation, variant and type to modifiers', () => {
    const wrapper = mountSplitter({ orientation: 'vertical', variant: 'tertiary', type: 'drag' })

    expect(classesOf(wrapper, 'splitter-handle')).toEqual([
      'h-splitter__handle',
      'h-splitter__handle--vertical',
      'h-splitter__handle--tertiary',
    ])

    expect(classesOf(wrapper, 'splitter-indicator')).toEqual([
      'h-splitter__indicator',
      'h-splitter__indicator--vertical',
      'h-splitter__indicator--drag',
    ])

    expect(wrapper.get('[data-slot=splitter-indicator] svg').classes()).toEqual([
      'h-splitter__icon',
    ])
  })

  it('drops the line for the handle type', () => {
    const wrapper = mountSplitter({ type: 'handle', variant: 'secondary' })

    expect(classesOf(wrapper, 'splitter-handle')).toEqual([
      'h-splitter__handle',
      'h-splitter__handle--secondary',
      'h-splitter__handle--handle',
    ])
  })
})
