import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import type { StepperItem } from '@/components/stepper/Stepper.types'
import Stepper from '@/components/stepper/Stepper.vue'

const items: StepperItem[] = [
  { title: 'Plan', description: 'Pick the dates', content: 'Plan body' },
  { title: 'Book', description: 'Reserve seats', content: 'Book body' },
]

const mountStepper = (props: Record<string, unknown> = {}) =>
  mount(Stepper, { props: { items, ...props } })

describe('Stepper theme', () => {
  it('applies the horizontal modifier by default; the default size and color add none', () => {
    expect(mountStepper().classes()).toEqual(['h-stepper', 'h-stepper--horizontal'])
  })

  it('applies the orientation, size and color modifiers', () => {
    const classes = mountStepper({
      orientation: 'vertical',
      size: 'lg',
      color: 'success',
    }).classes()

    expect(classes).toEqual(
      expect.arrayContaining(['h-stepper--vertical', 'h-stepper--lg', 'h-stepper--success']),
    )

    expect(mountStepper({ size: 'sm', color: 'default' }).classes()).toEqual(
      expect.arrayContaining(['h-stepper--sm', 'h-stepper--default']),
    )
  })

  it('styles the parts with element classes', () => {
    const wrapper = mountStepper()
    const slot = (name: string) => wrapper.get(`[data-slot=stepper-${name}]`).classes()

    expect(slot('header')).toEqual(['h-stepper__header'])
    expect(slot('trigger')).toEqual(['group/trigger', 'h-stepper__trigger'])
    expect(slot('indicator')).toEqual(['h-stepper__indicator'])
    expect(slot('title')).toEqual(['h-stepper__title'])
    expect(slot('description')).toEqual(['h-stepper__description'])
    expect(slot('separator')).toEqual(['h-stepper__separator'])
    expect(slot('content')).toEqual(['h-stepper__content'])
  })
})
