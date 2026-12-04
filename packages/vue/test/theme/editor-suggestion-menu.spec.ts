import type { Editor as TiptapEditor } from '@tiptap/vue-3'
import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { defineComponent, h, nextTick } from 'vue'
import type { Component } from 'vue'

import EditorMentionMenu from '@/components/editor-mention-menu/EditorMentionMenu.vue'
import EditorSuggestionMenu from '@/components/editor-suggestion-menu/EditorSuggestionMenu.vue'
import Editor from '@/components/editor/Editor.vue'

const nextFrame = () => {
  const { promise, resolve } = Promise.withResolvers<void>()
  requestAnimationFrame(() => resolve())

  return promise
}

const settle = async () => {
  await nextFrame()
  await nextFrame()
  for (let i = 0; i < 4; i++) await nextTick()
}

const wrappers: { unmount: () => void }[] = []

afterEach(() => {
  for (const wrapper of wrappers.splice(0)) wrapper.unmount()
  document.body.innerHTML = ''
})

type MenuOptions = { menu: Component; items: unknown[]; trigger: string }

const openMenu = async ({ menu, items, trigger }: MenuOptions) => {
  let instance: TiptapEditor | undefined

  const Harness = defineComponent({
    setup: () => () =>
      h(
        Editor,
        { modelValue: '<p></p>', 'aria-label': 'Notes' },
        {
          default: ({ editor }: { editor: TiptapEditor }) => {
            instance = editor

            return [h(menu, { items, editor })]
          },
        },
      ),
  })

  const wrapper = mount(Harness, { attachTo: document.body })
  wrappers.push(wrapper)
  await settle()
  instance!.chain().focus().insertContent(trigger).run()
  await settle()
}

const classesOf = (selector: string) => [...document.querySelector(selector)!.classList]

describe('EditorSuggestionMenu theme', () => {
  it('styles the panel, groups and rows with BEM classes', async () => {
    await openMenu({
      menu: EditorSuggestionMenu,
      trigger: '/',
      items: [
        {
          type: 'section',
          label: 'Style',
          items: [
            {
              kind: 'paragraph',
              label: 'Text',
              description: 'Plain text',
              icon: 'gravity-ui--text',
            },
          ],
        },
        { type: 'separator' },
        { kind: 'bulletList', label: 'Bullet list' },
      ],
    })

    expect(classesOf('[data-slot=editor-suggestion-menu]')).toContain('h-editor-suggestion-menu')
    expect(classesOf('[role=listbox] [role=group]')).toContain('h-editor-suggestion-menu__group')

    expect(classesOf('[role=listbox] [role=none]')).toEqual(['h-editor-suggestion-menu__separator'])

    expect(classesOf('[role=option]')).toContain('h-editor-suggestion-menu__item')

    expect(classesOf('[data-slot=editor-suggestion-menu-item-icon]')).toEqual([
      'h-editor-suggestion-menu__item-icon',
    ])

    expect(classesOf('[data-slot=editor-suggestion-menu-item-label]')).toEqual([
      'h-editor-suggestion-menu__item-label',
    ])

    expect(classesOf('[data-slot=editor-suggestion-menu-item-description]')).toEqual([
      'h-editor-suggestion-menu__item-description',
    ])
  })

  it('highlights the trigger in the editor with an element class', async () => {
    await openMenu({ menu: EditorSuggestionMenu, trigger: '/', items: [{ kind: 'paragraph' }] })

    expect(document.querySelector('.ProseMirror .h-editor-suggestion-menu__trigger')).not.toBeNull()
  })
})

describe('EditorMentionMenu theme', () => {
  it('shows the suggestion menu panel and rows', async () => {
    await openMenu({
      menu: EditorMentionMenu,
      trigger: '@',
      items: [{ id: 'ada', label: 'Ada Lovelace', icon: 'gravity-ui--person' }],
    })

    expect(classesOf('[data-slot=editor-mention-menu]')).toContain('h-editor-suggestion-menu')
    expect(classesOf('[role=option]')).toContain('h-editor-suggestion-menu__item')

    expect(classesOf('[data-slot=editor-mention-menu-item-icon]')).toEqual([
      'h-editor-suggestion-menu__item-icon',
    ])
  })
})
