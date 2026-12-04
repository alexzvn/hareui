import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import type { VNode } from 'vue'
import { h, nextTick } from 'vue'

import ChartPolarAngleAxis from '@/components/chart/ChartPolarAngleAxis.vue'
import ChartPolarGrid from '@/components/chart/ChartPolarGrid.vue'
import ChartPolarRadiusAxis from '@/components/chart/ChartPolarRadiusAxis.vue'
import ChartRadar from '@/components/chart/ChartRadar.vue'
import ChartTooltip from '@/components/chart/ChartTooltip.vue'
import RadarChart from '@/components/radar-chart/RadarChart.vue'

const data = [
  { month: 'Jan', organic: 0, paid: 10 },
  { month: 'Feb', organic: 10, paid: 10 },
  { month: 'Mar', organic: 20, paid: 0 },
]

const settle = async () => {
  await flushPromises()
  await nextTick()
}

const mountChart = (props: Record<string, unknown> = {}) => {
  const children = (): VNode[] => [
    h(ChartPolarGrid),
    h(ChartPolarAngleAxis, { dataKey: 'month' }),
    h(ChartPolarRadiusAxis),
    h(ChartRadar, { dataKey: 'organic', isAnimationActive: false }),
    h(ChartTooltip),
  ]

  return mount(RadarChart, {
    props: {
      data,
      width: 400,
      height: 200,
      margin: { top: 10, right: 10, bottom: 10, left: 10 },
      ...props,
    },
    slots: { default: children },
    attachTo: document.body,
  })
}

describe('RadarChart theme', () => {
  it('maps the drawn parts to the chart classes', async () => {
    const wrapper = mountChart()

    await settle()
    expect(wrapper.classes()).toEqual(['h-chart'])
    expect(wrapper.get('[data-slot=chart-surface]').classes()).toEqual(['h-chart__surface'])
    expect(wrapper.get('[data-slot=chart-polar-grid]').classes()).toEqual(['h-chart__polar-grid'])

    expect(wrapper.get('[data-slot=chart-polar-angle-axis-line]').classes()).toEqual([
      'h-chart__axis-line',
    ])

    expect(wrapper.get('[data-slot=chart-polar-angle-axis-tick] text').classes()).toEqual([
      'h-chart__angle-tick',
    ])

    expect(wrapper.get('[data-slot=chart-polar-radius-axis-line]').classes()).toEqual([
      'h-chart__radius-axis-line',
    ])

    expect(wrapper.get('[data-slot=chart-polar-radius-axis-tick] text').classes()).toEqual([
      'h-chart__radius-tick',
    ])

    expect(wrapper.get('[data-slot=chart-radar]').classes()).toEqual([])
    expect(wrapper.get('[data-slot=chart-radar-polygon]').classes()).toEqual([])
    wrapper.unmount()
  })

  it('marks the active point with the active dot', async () => {
    const wrapper = mountChart()

    await settle()
    const surface = wrapper.get('[data-slot=chart-surface]').element as SVGElement

    surface.focus()
    surface.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }))
    await settle()
    expect(wrapper.get('[data-slot=chart-active-dot]').classes()).toEqual(['h-chart__active-dot'])
    wrapper.unmount()
  })

  it('applies ui overrides to the drawn parts', async () => {
    const wrapper = mountChart({ ui: { polarGrid: 'stroke-accent', radar: 'custom-radar' } })

    await settle()

    expect(wrapper.get('[data-slot=chart-polar-grid]').classes()).toEqual([
      'h-chart__polar-grid',
      'stroke-accent',
    ])

    expect(wrapper.get('[data-slot=chart-radar-polygon]').classes()).toEqual(['custom-radar'])
    wrapper.unmount()
  })
})
