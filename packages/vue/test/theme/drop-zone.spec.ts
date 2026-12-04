import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import DropZone from '@/components/drop-zone/DropZone.vue'

describe('DropZone theme', () => {
  it('maps the area parts to BEM classes', () => {
    const wrapper = mount(DropZone, { props: { label: 'Upload', description: 'PNG up to 5 MB' } })

    expect(wrapper.classes()).toEqual(['h-drop-zone'])
    expect(wrapper.get('[data-slot=drop-zone-area]').classes()).toEqual(['h-drop-zone__area'])
    expect(wrapper.get('[data-slot=drop-zone-icon]').classes()).toEqual(['h-drop-zone__icon'])
    expect(wrapper.get('[data-slot=drop-zone-focus-target]').classes()).toEqual(['sr-only'])
    expect(wrapper.get('[data-slot=drop-zone-input]').classes()).toEqual(['sr-only'])
  })

  it('styles the file parts inside it from its `ui`', () => {
    const wrapper = mount(DropZone, {
      props: {
        defaultValue: [new File(['x'], 'a.png', { type: 'image/png' })],
        ui: { fileItem: 'border-accent' },
      },
    })

    expect(wrapper.get('[data-slot=drop-zone-file-list]').classes()).toEqual([
      'h-drop-zone__file-list',
      'relative',
    ])

    expect(wrapper.get('[data-slot=drop-zone-file-item]').classes()).toEqual([
      'h-drop-zone__file-item',
      'border-accent',
    ])

    expect(wrapper.get('[data-slot=drop-zone-file-name]').classes()).toEqual([
      'h-drop-zone__file-name',
    ])
  })
})
