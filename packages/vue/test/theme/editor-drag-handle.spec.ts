import type { Editor as TiptapEditor } from '@tiptap/vue-3'
import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { defineComponent, h, nextTick } from 'vue'

import EditorDragHandle from '@/components/editor-drag-handle/EditorDragHandle.vue'
import Editor from '@/components/editor/Editor.vue'

const nextFrame = () => {
  const { promise, resolve } = Promise.withResolvers<void>()
  requestAnimationFrame(() => resolve())

  return promise
}

const wrappers: { unmount: () => void }[] = []

afterEach(() => {
  for (const wrapper of wrappers.splice(0)) wrapper.unmount()
  document.body.innerHTML = ''
})

describe('EditorDragHandle theme', () => {
  it('styles the grip with the block class and keeps utilities on its Button', async () => {
    const Harness = defineComponent({
      setup: () => () =>
        h(
          Editor,
          { modelValue: '<p>One</p>', 'aria-label': 'Notes' },
          { default: ({ editor }: { editor: TiptapEditor }) => [h(EditorDragHandle, { editor })] },
        ),
    })

    wrappers.push(mount(Harness, { attachTo: document.body }))
    await nextFrame()
    await nextTick()

    const handle = document.querySelector('[data-slot=editor-drag-handle]')!
    const button = document.querySelector('[data-slot=editor-drag-handle-button]')!

    expect(handle.classList).toContain('h-editor-drag-handle')
    expect(button.classList).toContain('cursor-grab')
  })
})
