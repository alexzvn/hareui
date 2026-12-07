import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'

import PromptSuggestion from '@/components/prompt-suggestion/PromptSuggestion.vue'

const mountSuggestions = (props: Record<string, unknown> = {}) =>
  mount(PromptSuggestion, { props, attachTo: document.body })

afterEach(() => {
  document.body.innerHTML = ''
})

describe('PromptSuggestion theme', () => {
  it('applies the variant modifier', () => {
    expect(mountSuggestions({ items: ['Plan a trip'] }).classes()).toEqual([
      'h-prompt-suggestion',
      'h-prompt-suggestion--pill',
    ])

    expect(mountSuggestions({ items: ['Plan a trip'], variant: 'card' }).classes()).toContain(
      'h-prompt-suggestion--card',
    )
  })

  it('styles the header, groups and prompts with element classes', () => {
    const wrapper = mountSuggestions({
      title: 'Ideas',
      description: 'Start from one of these',
      groups: [{ label: 'Travel', description: 'Trips', items: ['Plan a trip'] }],
    })

    const slot = (name: string) => wrapper.get(`[data-slot=prompt-suggestion-${name}]`).classes()

    expect(slot('header')).toEqual(['h-prompt-suggestion__header'])
    expect(slot('title')).toEqual(['h-prompt-suggestion__title'])
    expect(slot('description')).toEqual(['h-prompt-suggestion__description'])
    expect(slot('group')).toEqual(['h-prompt-suggestion__group'])
    expect(slot('group-label')).toEqual(['h-prompt-suggestion__group-label'])
    expect(slot('items')).toEqual(['h-prompt-suggestion__items'])
    expect(slot('item')).toEqual(['h-prompt-suggestion__item'])
    expect(slot('item-label')).toEqual(['h-prompt-suggestion__item-label'])
  })
})
