import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import PressableFeedback from '@/components/pressable-feedback/PressableFeedback.vue'

const OVERLAY = ['pointer-events-none', 'absolute', 'inset-0']

const mountPressable = (props: Record<string, unknown> = {}) =>
  mount(PressableFeedback, { props, slots: { default: 'Save' } })

describe('PressableFeedback theme', () => {
  it('applies the BEM classes, the layer positioning in the markup', () => {
    const wrapper = mountPressable({ highlight: true, ripple: true, hold: true, progress: true })
    expect(wrapper.classes()).toEqual(['h-pressable-feedback', 'relative'])

    expect(wrapper.get('[data-slot=pressable-feedback-highlight]').classes()).toEqual([
      'h-pressable-feedback__highlight',
      ...OVERLAY,
    ])

    expect(wrapper.get('[data-slot=pressable-feedback-ripple]').classes()).toEqual([
      'h-pressable-feedback__ripple',
      ...OVERLAY,
      'overflow-hidden',
    ])

    expect(wrapper.get('[data-slot=pressable-feedback-hold]').classes()).toEqual([
      'h-pressable-feedback__hold',
      ...OVERLAY,
    ])

    expect(wrapper.get('[data-slot=pressable-feedback-progress]').classes()).toEqual([
      'h-pressable-feedback__progress',
      ...OVERLAY,
    ])
  })

  it('adds a sweep modifier for every direction but the default right', () => {
    const right = mountPressable({ hold: true })
    expect(right.get('[data-slot=pressable-feedback-hold]').classes()).not.toContain(
      'h-pressable-feedback__hold--right',
    )

    for (const sweep of ['left', 'down', 'up']) {
      const wrapper = mountPressable({ hold: { sweep }, progress: { sweep } })
      expect(wrapper.get('[data-slot=pressable-feedback-hold]').classes()).toContain(
        `h-pressable-feedback__hold--${sweep}`,
      )

      expect(wrapper.get('[data-slot=pressable-feedback-progress]').classes()).toContain(
        `h-pressable-feedback__progress--${sweep}`,
      )
    }
  })
})
