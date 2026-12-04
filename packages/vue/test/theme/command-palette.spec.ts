import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'

import type {
  CommandPaletteGroup,
  CommandPaletteProps,
} from '@/components/command-palette/CommandPalette.types'
import CommandPalette from '@/components/command-palette/CommandPalette.vue'

const groups: CommandPaletteGroup[] = [
  {
    id: 'files',
    label: 'Files',
    items: [
      { label: 'Open recent', description: 'Pick a file', suffix: 'from disk', active: true },
      { label: 'Rename file' },
    ],
  },
]

const mountPalette = async (props: CommandPaletteProps = {}) => {
  const wrapper = mount(CommandPalette, { props: { groups, ...props }, attachTo: document.body })
  await flushPromises()

  return wrapper
}

const slot = (name: string) => [
  ...document.querySelector(`[data-slot=command-palette-${name}]`)!.classList,
]

afterEach(() => {
  document.body.innerHTML = ''
})

describe('CommandPalette theme', () => {
  it('adds no modifier for the default size', async () => {
    const wrapper = await mountPalette()

    expect(wrapper.classes()).toEqual(['h-command-palette'])
  })

  it('applies the size modifiers', async () => {
    expect((await mountPalette({ size: 'sm' })).classes()).toContain('h-command-palette--sm')
    expect((await mountPalette({ size: 'lg' })).classes()).toContain('h-command-palette--lg')
  })

  it('styles the parts with element classes', async () => {
    await mountPalette()

    expect(slot('input')).toEqual(['h-command-palette__input'])
    expect(slot('input-field')).toContain('h-command-palette__input-field')
    expect(slot('viewport')).toContain('h-command-palette__viewport')
    expect(slot('group')).toContain('h-command-palette__group')
    expect(slot('label')).toContain('h-command-palette__label')
    expect(slot('item-label-base')).toEqual(['h-command-palette__item-label-base'])
    expect(slot('item-label-suffix')).toEqual(['h-command-palette__item-label-suffix'])
    expect(slot('item-description')).toEqual(['h-command-palette__item-description'])
  })

  it('marks an active item with a modifier', async () => {
    await mountPalette()
    const [active, plain] = document.querySelectorAll('[role=option]')

    expect([...active!.classList]).toEqual(
      expect.arrayContaining(['h-command-palette__item', 'h-command-palette__item--active']),
    )

    expect([...plain!.classList]).not.toContain('h-command-palette__item--active')
  })
})
