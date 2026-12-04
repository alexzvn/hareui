import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import TrendChip from '@/components/trend-chip/TrendChip.vue'

const indicator = (props: Record<string, unknown>) =>
  mount(TrendChip, { props: { label: '12%', ...props } }).get('[data-slot="trend-chip-indicator"]')

describe('TrendChip theme', () => {
  it('sizes the indicator per size; the default `sm` adds no modifier', () => {
    expect(indicator({}).classes()).toEqual(['h-trend-chip__indicator'])
    expect(indicator({ size: 'md' }).classes()).toContain('h-trend-chip__indicator--md')
    expect(indicator({ size: 'lg' }).classes()).toContain('h-trend-chip__indicator--lg')
  })

  it('rotates the arrow for the down trend only', () => {
    expect(indicator({ trend: 'down' }).classes()).toContain('rotate-180')
    expect(indicator({ trend: 'up' }).classes()).not.toContain('rotate-180')
  })

  it('styles the label, value and suffix', () => {
    const wrapper = mount(TrendChip, {
      props: { label: '12%' },
      slots: { suffix: () => 'vs last week' },
    })

    expect(wrapper.get('[data-slot="trend-chip-value"]').classes()).toEqual(['h-trend-chip__value'])

    expect(wrapper.get('[data-slot="trend-chip-suffix"]').classes()).toEqual([
      'h-trend-chip__suffix',
    ])

    expect(
      wrapper.get('[data-slot="trend-chip-value"]').element.parentElement?.classList,
    ).toContain('h-trend-chip__label')
  })
})
