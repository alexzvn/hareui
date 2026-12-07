import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import type { VNode } from 'vue'
import { h, nextTick } from 'vue'

import BarChart from '@/components/bar-chart/BarChart.vue'
import ChartBar from '@/components/chart/ChartBar.vue'
import ChartGrid from '@/components/chart/ChartGrid.vue'
import ChartTooltip from '@/components/chart/ChartTooltip.vue'
import ChartXAxis from '@/components/chart/ChartXAxis.vue'
import ChartYAxis from '@/components/chart/ChartYAxis.vue'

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
    h(ChartGrid),
    h(ChartXAxis, { dataKey: 'month' }),
    h(ChartYAxis, { width: 40 }),
    h(ChartBar, { dataKey: 'organic', isAnimationActive: false }),
    h(ChartTooltip),
  ]

  return mount(BarChart, {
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

const showCursor = async (wrapper: ReturnType<typeof mountChart>) => {
  const surface = wrapper.get('[data-slot=chart-surface]').element as SVGElement

  surface.focus()
  surface.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }))
  await settle()
}

describe('BarChart theme', () => {
  it('maps the drawn parts to the chart classes', async () => {
    const wrapper = mountChart()

    await settle()
    expect(wrapper.classes()).toEqual(['h-chart'])
    expect(wrapper.get('[data-slot=chart-surface]').classes()).toEqual(['h-chart__surface'])
    expect(wrapper.get('[data-slot=chart-grid]').classes()).toEqual(['h-chart__grid'])
    expect(wrapper.get('[data-slot=chart-axis-line]').classes()).toEqual(['h-chart__axis-line'])
    expect(wrapper.get('[data-slot=chart-tick-line]').classes()).toEqual(['h-chart__tick-line'])
    expect(wrapper.get('[data-slot=chart-tick]').classes()).toEqual(['h-chart__tick'])
    expect(wrapper.get('[data-slot=chart-bar]').classes()).toEqual([])
    wrapper.unmount()
  })

  it('draws the band cursor out of the pointer’s way', async () => {
    const wrapper = mountChart()

    await settle()
    await showCursor(wrapper)
    expect(wrapper.get('[data-slot=chart-cursor]').attributes('data-kind')).toBe('band')

    expect(wrapper.get('[data-slot=chart-cursor]').classes()).toEqual([
      'pointer-events-none',
      'h-chart__cursor',
    ])

    wrapper.unmount()
  })

  it('applies ui overrides to the drawn parts', async () => {
    const wrapper = mountChart({ ui: { tick: 'fill-foreground', series: 'custom-series' } })

    await settle()

    expect(wrapper.get('[data-slot=chart-tick]').classes()).toEqual([
      'h-chart__tick',
      'fill-foreground',
    ])

    expect(wrapper.get('[data-slot=chart-bar]').classes()).toEqual(['custom-series'])
    wrapper.unmount()
  })
})
