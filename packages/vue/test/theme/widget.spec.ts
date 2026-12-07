import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import Widget from '@/components/widget/Widget.vue'

describe('Widget theme', () => {
  it('applies the BEM classes to every part', () => {
    const wrapper = mount(Widget, {
      props: { title: 'Revenue', description: 'Today', legend: [{ label: 'Sales', color: 'red' }] },
      slots: { default: () => 'Body', footer: () => 'Footer' },
    })

    expect(wrapper.classes()).toEqual(['h-widget'])
    const parts = ['header', 'title', 'description', 'legend', 'legend-item', 'legend-item-dot']
    for (const part of [...parts, 'legend-item-label', 'content', 'footer'])
      expect(wrapper.get(`[data-slot="widget-${part}"]`).classes()).toEqual([`h-widget__${part}`])
  })
})
