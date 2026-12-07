import type { Editor as TiptapEditor } from '@tiptap/vue-3'
import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { defineComponent, h, nextTick } from 'vue'

import type { EditorToolbarItem } from '@/components/editor-toolbar/EditorToolbar.types'
import EditorToolbar from '@/components/editor-toolbar/EditorToolbar.vue'
import type { EditorProps } from '@/components/editor/Editor.types'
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

type HarnessOptions = { props?: Partial<EditorProps>; items?: EditorToolbarItem[][] }

const mountEditor = async ({ props = {}, items }: HarnessOptions = {}) => {
  const Harness = defineComponent({
    setup: () => () =>
      h(
        Editor,
        { modelValue: '<p>Text</p>', 'aria-label': 'Notes', ...props },
        {
          default: ({ editor }: { editor: TiptapEditor }) =>
            items ? [h(EditorToolbar, { editor, items })] : [],
          footer: () => [h('span', 'Footer')],
        },
      ),
  })

  const wrapper = mount(Harness, { attachTo: document.body })
  wrappers.push(wrapper)
  await settle()
}

const classesOf = (selector: string) => [...document.querySelector(selector)!.classList]

describe('Editor theme', () => {
  it('styles the shell, the scrolling area, the document and the footer', async () => {
    await mountEditor()

    expect(classesOf('[data-slot=editor]')).toEqual(['h-editor'])
    expect(classesOf('[data-slot=editor-content]')).toEqual(['h-editor__viewport'])
    expect(classesOf('.ProseMirror')).toContain('h-editor__content')
    expect(classesOf('[data-slot=editor-footer]')).toEqual(['h-editor__footer'])
  })

  it('applies the variant and disabled modifiers', async () => {
    await mountEditor({ props: { variant: 'secondary', disabled: true } })

    expect(classesOf('[data-slot=editor]')).toEqual(
      expect.arrayContaining(['h-editor--secondary', 'h-editor--disabled']),
    )
  })

  it('marks the first-line placeholder mode on the document', async () => {
    await mountEditor({ props: { placeholder: { placeholder: 'Write', mode: 'firstLine' } } })

    expect(classesOf('.ProseMirror')).toContain('h-editor__content--placeholder-first-line')
  })
})

describe('EditorToolbar theme', () => {
  it('styles the groups, separators and link trigger with element classes', async () => {
    await mountEditor({ items: [[{ kind: 'mark', mark: 'bold' }], [{ kind: 'link' }]] })

    expect(classesOf('[data-slot=editor-toolbar-group]')).toEqual(['h-editor-toolbar__group'])

    expect(classesOf('[data-slot=editor-toolbar-separator]')).toContain(
      'h-editor-toolbar__separator',
    )

    expect(classesOf('[data-slot=editor-toolbar-url-trigger]')).toEqual([
      'h-editor-toolbar__url-trigger',
    ])
  })
})
