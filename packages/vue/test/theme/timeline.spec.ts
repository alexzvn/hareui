import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import Timeline from '@/components/timeline/Timeline.vue'

const items = [
  { title: 'Ordered', value: 'ordered' },
  { title: 'Shipped', value: 'shipped' },
  { title: 'Delivered', value: 'delivered', status: 'muted' as const },
]

describe('Timeline theme', () => {
  it('maps orientation, size, density and color to root modifiers', () => {
    const wrapper = mount(Timeline, {
      props: { items, orientation: 'horizontal', size: 'lg', density: 'compact', color: 'success' },
    })

    expect(wrapper.get('[data-slot=timeline]').classes()).toEqual([
      'h-timeline',
      'h-timeline--horizontal',
      'h-timeline--lg',
      'h-timeline--compact',
      'h-timeline--success',
    ])
  })

  it('adds no modifier for the default size, density and color', () => {
    const wrapper = mount(Timeline, { props: { items } })

    expect(wrapper.get('[data-slot=timeline]').classes()).toEqual([
      'h-timeline',
      'h-timeline--vertical',
    ])
  })

  it('marks the active event as current and fills the connectors before it', () => {
    const wrapper = mount(Timeline, { props: { items, modelValue: 'shipped' } })
    const indicators = wrapper.findAll('[data-slot=timeline-indicator]')
    const separators = wrapper.findAll('[data-slot=timeline-separator]')

    expect(indicators[1].classes()).toContain('h-timeline__indicator--current')
    expect(indicators[2].classes()).toContain('h-timeline__indicator--muted')
    expect(separators[0].classes()).toContain('h-timeline__separator--filled')
    expect(separators[1].classes()).not.toContain('h-timeline__separator--filled')
  })

  it('centers the rail only in the vertical layout', () => {
    const vertical = mount(Timeline, { props: { items, axis: 'center' } })

    const horizontal = mount(Timeline, {
      props: { items, axis: 'center', orientation: 'horizontal' },
    })

    expect(vertical.get('[data-slot=timeline]').classes()).toContain('h-timeline--center')
    expect(horizontal.get('[data-slot=timeline]').classes()).not.toContain('h-timeline--center')
  })

  it('puts start-side content and its date on the start-side modifiers', () => {
    const wrapper = mount(Timeline, {
      props: {
        axis: 'center',
        items: [{ title: 'Ordered', date: 'Mon', side: 'start' as const }],
      },
    })

    expect(wrapper.get('[data-slot=timeline-wrapper]').classes()).toContain(
      'h-timeline__wrapper--start',
    )

    expect(wrapper.get('[data-slot=timeline-date]').classes()).toContain('h-timeline__date--start')
  })

  it('drops the border of an avatar marker', () => {
    const wrapper = mount(Timeline, {
      props: { items: [{ title: 'Ann', avatar: { alt: 'Ann' } }] },
    })

    expect(wrapper.get('[data-slot=timeline-indicator]').classes()).toContain(
      'h-timeline__indicator--avatar',
    )
  })
})
