import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'

import FormField from '@/components/form-field/FormField.vue'
import NumberStepper from '@/components/number-stepper/NumberStepper.vue'
import Switch from '@/components/switch/Switch.vue'

describe('FormField theme', () => {
  it('sizes the label and the texts around the control', () => {
    const wrapper = mount(FormField, {
      props: {
        label: 'Email',
        hint: 'Optional',
        description: 'For receipts',
        help: 'We never share it',
        size: 'lg',
      },
      slots: { default: () => h('input') },
    })

    expect(wrapper.classes()).toEqual(['h-form-field'])
    expect(wrapper.get('[data-slot=label]').classes()).toContain('h-form-field__label--lg')

    expect(wrapper.get('[data-slot=form-field-hint]').classes()).toEqual([
      'h-form-field__hint',
      'h-form-field__hint--lg',
    ])

    const texts = wrapper.findAll('[data-slot=description]').map((el) => el.classes())

    expect(texts).toEqual([
      expect.arrayContaining(['h-form-field__description--lg']),
      expect.arrayContaining(['h-form-field__help--lg']),
    ])
  })

  it('size reaches an inner NumberStepper', () => {
    const wrapper = mount(() =>
      h(FormField, { label: 'Guests', size: 'sm' }, () => h(NumberStepper, { defaultValue: 2 })),
    )

    expect(wrapper.get('[data-slot=number-stepper]').classes()).toContain('h-number-stepper--sm')
  })

  it('size reaches an inner Switch', () => {
    const wrapper = mount(() =>
      h(FormField, { label: 'Notifications', size: 'sm' }, () => h(Switch)),
    )

    expect(wrapper.get('[data-slot=switch]').classes()).toContain('h-switch--sm')
  })

  it("the control's own size wins over the field's", () => {
    const wrapper = mount(() =>
      h(FormField, { label: 'Notifications', size: 'sm' }, () => h(Switch, { size: 'lg' })),
    )

    const classes = wrapper.get('[data-slot=switch]').classes()
    expect(classes).toContain('h-switch--lg')
    expect(classes).not.toContain('h-switch--sm')
  })
})
