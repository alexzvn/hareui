import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'

import Metric from '@/components/metric/Metric.vue'

describe('Metric theme', () => {
  it('puts a bottom chart below the value', () => {
    const wrapper = mount(Metric, { props: { value: 1 }, slots: { chart: () => h('svg') } })

    expect(wrapper.classes()).toContain('h-metric')

    expect(wrapper.get('[data-slot="metric-chart"]').classes()).toEqual([
      'h-metric__chart',
      'h-metric__chart--bottom',
    ])
  })

  it('puts an inline chart beside the value and the trend', () => {
    const wrapper = mount(Metric, {
      props: { value: 1, chartPlacement: 'inline', trend: { label: '+10%' } },
      slots: { chart: () => h('svg') },
    })

    expect(wrapper.get('[data-slot="metric-content"]').classes()).toContain(
      'h-metric__content--inline',
    )

    expect(wrapper.get('[data-slot="metric-value"]').classes()).toContain('h-metric__value--inline')
    expect(wrapper.get('[data-slot="metric-trend"]').classes()).toContain('h-metric__trend--inline')

    expect(wrapper.get('[data-slot="metric-chart"]').classes()).toEqual([
      'h-metric__chart',
      'h-metric__chart--inline',
    ])
  })

  it('tints the icon box by status', () => {
    const wrapper = mount(Metric, {
      props: { title: 'Errors', value: 3, icon: 'i-x', status: 'danger' },
    })

    expect(wrapper.get('[data-slot="metric-icon"]').classes()).toEqual([
      'h-metric__icon',
      'h-metric__icon--danger',
    ])
  })
})
