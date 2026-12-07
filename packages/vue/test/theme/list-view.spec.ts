import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import ListView from '@/components/list-view/ListView.vue'

const items = [
  { value: 'docs', label: 'Documents' },
  { value: 'photos', label: 'Photos' },
]

describe('ListView theme', () => {
  it('wraps primary rows in a tinted container', () => {
    const wrapper = mount(ListView, { props: { items, ariaLabel: 'Files' } })

    expect(wrapper.classes()).toEqual(['h-list-view', 'h-list-view--primary'])

    expect(wrapper.get('[data-slot=list-view-item]').classes()).toEqual([
      'h-list-view__item',
      'h-list-view__item--primary',
    ])
  })

  it('leaves secondary rows on the page surface', () => {
    const wrapper = mount(ListView, { props: { items, ariaLabel: 'Files', variant: 'secondary' } })

    expect(wrapper.classes()).toEqual(['h-list-view'])

    expect(wrapper.get('[data-slot=list-view-item]').classes()).toEqual([
      'h-list-view__item',
      'h-list-view__item--secondary',
    ])
  })
})
