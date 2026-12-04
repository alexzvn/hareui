import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'

import ItemCardGroup from '@/components/item-card-group/ItemCardGroup.vue'
import ItemCard from '@/components/item-card/ItemCard.vue'

describe('ItemCard theme', () => {
  it('applies the variant to the card and its icon box', () => {
    const wrapper = mount(ItemCard, {
      props: { title: 'Billing', icon: 'i-x', variant: 'secondary' },
    })

    expect(wrapper.classes()).toEqual(['h-item-card', 'h-item-card--secondary'])

    expect(wrapper.get('[data-slot=item-card-icon]').classes()).toEqual([
      'h-item-card__icon',
      'h-item-card__icon--secondary',
    ])
  })

  it('marks a pressable card and its title', () => {
    const wrapper = mount(ItemCard, { props: { title: 'Billing', href: '/billing' } })

    expect(wrapper.classes()).toContain('h-item-card--pressable')

    expect(wrapper.get('[data-slot=item-card-title]').classes()).toContain(
      'h-item-card__title--pressable',
    )
  })

  it('marks a disabled card', () => {
    const wrapper = mount(ItemCard, { props: { title: 'Billing', disabled: true } })

    expect(wrapper.classes()).toContain('h-item-card--disabled')
  })
})

describe('ItemCardGroup theme', () => {
  it('drops the surface of the cards in a list', () => {
    const wrapper = mount(ItemCardGroup, {
      props: { variant: 'tertiary' },
      slots: {
        default: () => [h(ItemCard, { title: 'Profile' }), h(ItemCard, { title: 'Security' })],
      },
    })

    expect(wrapper.classes()).toEqual([
      'h-item-card-group',
      'h-item-card-group--tertiary',
      'h-item-card-group--list',
    ])

    for (const card of wrapper.findAll('[data-slot=item-card]'))
      expect(card.classes()).toEqual(['h-item-card', 'h-item-card--tertiary', 'h-item-card--list'])
  })

  it('gives every card in a grid its own surface', () => {
    const wrapper = mount(ItemCardGroup, {
      props: { layout: 'grid', title: 'Account' },
      slots: { default: () => h(ItemCard, { title: 'Profile' }) },
    })

    expect(wrapper.classes()).toContain('h-item-card-group--grid')

    expect(wrapper.get('[data-slot=item-card-group-header]').classes()).toContain(
      'h-item-card-group__header--grid',
    )

    expect(wrapper.get('[data-slot=item-card]').classes()).toContain('h-item-card--grid')
  })
})
