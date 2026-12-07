import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import MetricGroup from '@/components/metric-group/MetricGroup.vue'

describe('MetricGroup theme', () => {
  it('lays metrics out in a row by default', () => {
    expect(mount(MetricGroup).classes()).toEqual(['h-metric-group'])
  })

  it('stacks always or below a breakpoint', () => {
    expect(mount(MetricGroup, { props: { stacked: true } }).classes()).toEqual([
      'h-metric-group',
      'h-metric-group--stacked',
    ])

    expect(mount(MetricGroup, { props: { stacked: 'md' } }).classes()).toContain(
      'h-metric-group--stacked-md',
    )
  })
})
