import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, h, nextTick, ref } from 'vue'

import ChatAttachment from '@/components/chat-attachment/ChatAttachment.vue'
import ChatAttachmentGroup from '@/components/chat-attachment/ChatAttachmentGroup.vue'
import ChatAttachmentInput from '@/components/chat-attachment/ChatAttachmentInput.vue'
import { resolveFileKind } from '@/components/chat-attachment/fileKind'
import type { ChatFilePart } from '@/types/chat'

const imagePart: ChatFilePart = {
  type: 'file',
  mediaType: 'image/png',
  url: 'https://example.com/photo.png',
  filename: 'photo.png',
}

const pdfPart: ChatFilePart = {
  type: 'file',
  mediaType: 'application/pdf',
  url: 'https://example.com/report.pdf',
  filename: 'report.pdf',
}

// A drag event carrying files, built by hand so it doesn't depend on the DOM's DataTransfer support
const dragEvent = (type: string, files: File[]) => {
  const event = new Event(type, { bubbles: true, cancelable: true })

  Object.defineProperty(event, 'dataTransfer', {
    value: {
      types: ['Files'],
      files,
      items: files.map((f) => ({ kind: 'file', type: f.type })),
      dropEffect: 'none',
    },
  })

  return event
}

const dispatch = async (wrapper: ReturnType<typeof mount>, type: string, files: File[]) => {
  wrapper.element.dispatchEvent(dragEvent(type, files))
  await nextTick()
}

describe('chat-attachment', () => {
  it('previews an image part as a media thumbnail', () => {
    const wrapper = mount(ChatAttachment, { props: { part: imagePart } })

    expect(wrapper.attributes('data-variant')).toBe('media')
    expect(wrapper.find('img').attributes('src')).toBe('https://example.com/photo.png')
    expect(wrapper.find('img').attributes('alt')).toBe('photo.png')
  })

  it('names a thumbnail in its tooltip, since the hover caption truncates', () => {
    const wrapper = mount(ChatAttachment, { props: { part: imagePart } })

    expect(wrapper.attributes('title')).toBe('photo.png')
  })

  it('renders other files as a card with the name and the extension', () => {
    const wrapper = mount(ChatAttachment, { props: { part: pdfPart } })

    expect(wrapper.attributes('data-variant')).toBe('file')
    expect(wrapper.find('[data-slot=chat-attachment-name]').text()).toBe('report.pdf')
    expect(wrapper.find('[data-slot=chat-attachment-size]').text()).toBe('PDF')
  })

  it('shows the formatted size of a picked file', () => {
    const file = new File(['x'.repeat(2048)], 'notes.txt', { type: 'text/plain' })
    const wrapper = mount(ChatAttachment, { props: { file } })

    expect(wrapper.find('[data-slot=chat-attachment-name]').text()).toBe('notes.txt')
    expect(wrapper.find('[data-slot=chat-attachment-size]').text()).toBe('2 KB')
  })

  it('emits remove from a labelled remove button', async () => {
    const wrapper = mount(ChatAttachment, { props: { part: pdfPart, removable: true } })
    const remove = wrapper.find('[data-slot=chat-attachment-remove]')

    expect(remove.attributes('aria-label')).toBe('Remove report.pdf')

    await remove.trigger('click')

    expect(wrapper.emitted('remove')).toHaveLength(1)
  })

  it('has no remove button unless removable', () => {
    const wrapper = mount(ChatAttachment, { props: { part: pdfPart } })

    expect(wrapper.find('[data-slot=chat-attachment-remove]').exists()).toBe(false)
  })

  it('swaps the icon of a file card for a spinner and shimmers its name while uploading', () => {
    const wrapper = mount(ChatAttachment, { props: { part: pdfPart, status: 'uploading' } })
    const name = wrapper.find('[data-slot=chat-attachment-name]')

    expect(wrapper.attributes('data-status')).toBe('uploading')
    expect(wrapper.find('[data-slot=chat-attachment-spinner]').exists()).toBe(true)
    expect(wrapper.find('[data-slot=chat-attachment-icon]').exists()).toBe(false)
    expect(name.find('[data-slot=text-shimmer]').exists()).toBe(true)
    expect(wrapper.find('[data-slot=chat-attachment-overlay]').exists()).toBe(false)
  })

  it('dims a thumbnail behind a spinner while uploading', () => {
    const wrapper = mount(ChatAttachment, { props: { part: imagePart, status: 'uploading' } })

    expect(wrapper.find('[data-slot=chat-attachment-overlay]').exists()).toBe(true)
    expect(wrapper.find('[data-slot=text-shimmer]').exists()).toBe(false)
  })

  it('says a file card failed under its name, and marks a failed thumbnail with an icon', () => {
    const card = mount(ChatAttachment, { props: { part: pdfPart, status: 'error' } })

    expect(card.find('[data-slot=chat-attachment-size]').text()).toBe('Upload failed')

    const thumbnail = mount(ChatAttachment, { props: { part: imagePart, status: 'error' } })
    const error = thumbnail.get('[data-slot=chat-attachment-error]')

    expect(error.attributes('role')).toBe('img')
    expect(error.attributes('aria-label')).toBe('Upload failed')
    expect(error.find('svg').exists()).toBe(true)
  })

  it('never leaves a thumbnail without alt text', async () => {
    const unnamed = { ...imagePart, filename: undefined }
    const wrapper = mount(ChatAttachment, { props: { part: unnamed } })
    const alt = () => wrapper.get('img').attributes('alt')

    expect(alt()).toBe('Image attachment')

    await wrapper.setProps({ alt: '' })

    expect(alt()).toBe('Image attachment')

    await wrapper.setProps({ alt: 'Whiteboard sketch' })

    expect(alt()).toBe('Whiteboard sketch')
  })

  it('renders a custom icon in place of the format icon', () => {
    const wrapper = mount(ChatAttachment, { props: { part: pdfPart, icon: 'i-custom-file' } })

    expect(wrapper.find('[data-slot=chat-attachment-icon] span.i-custom-file').exists()).toBe(true)
  })
})

describe('resolveFileKind', () => {
  it('reads the family from the media type', () => {
    expect(resolveFileKind('application/pdf', 'a')).toBe('pdf')
    expect(resolveFileKind('text/csv', 'a')).toBe('spreadsheet')
    expect(resolveFileKind('text/markdown', 'a')).toBe('text')
    expect(resolveFileKind('image/svg+xml', 'a')).toBe('image')
    expect(resolveFileKind('application/msword', 'a')).toBe('document')
  })

  it('falls back to the extension when the type is missing or generic', () => {
    expect(resolveFileKind('', 'budget.XLSX')).toBe('spreadsheet')
    expect(resolveFileKind('application/octet-stream', 'export.json')).toBe('code')
    expect(resolveFileKind('', 'archive.tgz')).toBe('archive')
    expect(resolveFileKind('', 'README')).toBe('file')
  })
})

describe('chat-attachment-group', () => {
  it('renders parts then files and emits remove with the index and the item', async () => {
    const file = new File(['a'], 'draft.md', { type: 'text/markdown' })
    const wrapper = mount(ChatAttachmentGroup, {
      props: { parts: [imagePart], files: [file], removable: true },
    })

    const removes = wrapper.findAll('[data-slot=chat-attachment-remove]')

    expect(wrapper.findAll('[data-slot=chat-attachment]')).toHaveLength(2)

    await removes[1]!.trigger('click')

    expect(wrapper.emitted('remove')).toEqual([[1, file]])
  })

  it('renders items with their own status and emits remove with the item', async () => {
    const items = [
      { name: 'roadmap.pdf', type: 'application/pdf', bytes: 1_258_291 },
      { name: 'budget.xlsx', bytes: 98_304, status: 'uploading' as const },
    ]

    const wrapper = mount(ChatAttachmentGroup, { props: { items, removable: true } })
    const attachments = wrapper.findAll('[data-slot=chat-attachment]')

    expect(attachments.map((a) => a.attributes('data-status'))).toEqual(['idle', 'uploading'])
    expect(attachments[0]!.find('[data-slot=chat-attachment-size]').text()).toBe('1.2 MB')

    await attachments[1]!.find('[data-slot=chat-attachment-remove]').trigger('click')

    expect(wrapper.emitted('remove')).toEqual([[1, items[1]]])
  })

  it("lets an item's own removable win over the group's", () => {
    const wrapper = mount(ChatAttachmentGroup, {
      props: {
        items: [{ name: 'notes.md' }, { name: 'brief.pdf', removable: false }],
        removable: true,
      },
    })

    expect(wrapper.findAll('[data-slot=chat-attachment-remove]')).toHaveLength(1)
  })

  const Composer = defineComponent({
    props: { names: { type: Array as () => string[], required: true } },
    emits: ['empty'],
    setup(props, { emit }) {
      const items = ref(props.names.map((name) => ({ name })))

      return () =>
        h(ChatAttachmentGroup, {
          items: items.value,
          removable: true,
          onRemove: (index: number) => items.value.splice(index, 1),
          onEmpty: () => emit('empty'),
        })
    },
  })

  const removeFocused = async (wrapper: ReturnType<typeof mount>, index: number) => {
    const button = wrapper.findAll<HTMLButtonElement>('[data-slot=chat-attachment-remove]')[index]!

    button.element.focus()
    await button.trigger('click')
    await flushPromises()
  }

  const focusedLabel = () => document.activeElement?.getAttribute('aria-label')

  it('moves focus to the next remove button, or the previous one after the last', async () => {
    const wrapper = mount(Composer, {
      props: { names: ['a.pdf', 'b.pdf', 'c.pdf'] },
      attachTo: document.body,
    })

    await removeFocused(wrapper, 1)

    expect(focusedLabel()).toBe('Remove c.pdf')

    await removeFocused(wrapper, 1)

    expect(focusedLabel()).toBe('Remove a.pdf')

    wrapper.unmount()
  })

  it('emits empty when the last attachment is removed', async () => {
    const wrapper = mount(Composer, { props: { names: ['a.pdf'] }, attachTo: document.body })

    await removeFocused(wrapper, 0)

    expect(wrapper.emitted('empty')).toHaveLength(1)

    wrapper.unmount()
  })

  describe('announcements', () => {
    afterEach(() => {
      vi.useRealTimers()
    })

    const live = (wrapper: ReturnType<typeof mount>) =>
      wrapper.get('[data-slot=chat-attachment-group-live]')

    it('announces each upload step once in one live region, named after the file', async () => {
      vi.useFakeTimers()

      const wrapper = mount(ChatAttachmentGroup, {
        props: { items: [{ name: 'a.pdf', status: 'uploading' as const }] },
      })

      expect(wrapper.findAll('[aria-live]')).toHaveLength(1)
      expect(live(wrapper).attributes('aria-live')).toBe('polite')
      expect(live(wrapper).text()).toBe('')

      vi.advanceTimersByTime(100)
      await nextTick()

      expect(live(wrapper).text()).toBe('Uploading a.pdf')

      await wrapper.setProps({ items: [{ name: 'a.pdf', status: 'idle' as const }] })

      expect(live(wrapper).text()).toBe('a.pdf uploaded')

      await wrapper.setProps({
        items: [{ name: 'a.pdf' }, { name: 'b.png', status: 'uploading' as const }],
      })

      expect(live(wrapper).text()).toBe('Uploading b.png')

      await wrapper.setProps({
        items: [{ name: 'a.pdf' }, { name: 'b.png', status: 'error' as const }],
      })

      expect(live(wrapper).text()).toBe('Upload of b.png failed')
    })

    it("stays quiet for attachments that arrive uploaded, such as a message's", async () => {
      vi.useFakeTimers()

      const wrapper = mount(ChatAttachmentGroup, { props: { parts: [imagePart, pdfPart] } })

      vi.advanceTimersByTime(100)
      await nextTick()

      expect(live(wrapper).text()).toBe('')
    })
  })
})

describe('chat-attachment-input', () => {
  const png = new File(['a'], 'a.png', { type: 'image/png' })
  const txt = new File(['b'], 'b.txt', { type: 'text/plain' })

  it('emits the accepted files of a drop', async () => {
    const wrapper = mount(ChatAttachmentInput, { props: { accept: 'image/*' } })

    await dispatch(wrapper, 'drop', [png, txt])

    expect(wrapper.emitted('select')).toEqual([[[png]]])
  })

  it('emits the files outside accept as reject', async () => {
    const wrapper = mount(ChatAttachmentInput, { props: { accept: 'image/*' } })

    await dispatch(wrapper, 'drop', [png, txt])

    expect(wrapper.emitted('reject')).toEqual([[[txt], 'accept']])
  })

  it('keeps the first file when multiple is off and ignores drops when disabled', async () => {
    const wrapper = mount(ChatAttachmentInput, { props: { multiple: false } })

    await dispatch(wrapper, 'drop', [png, txt])

    expect(wrapper.emitted('select')).toEqual([[[png]]])

    await wrapper.setProps({ disabled: true })
    await dispatch(wrapper, 'drop', [txt])

    expect(wrapper.emitted('select')).toHaveLength(1)
  })

  it('emits the files after the first as reject when multiple is off', async () => {
    const wrapper = mount(ChatAttachmentInput, { props: { multiple: false } })

    await dispatch(wrapper, 'drop', [png, txt])

    expect(wrapper.emitted('reject')).toEqual([[[txt], 'multiple']])
  })

  it('emits the accepted files of a paste and leaves text pastes alone', async () => {
    const wrapper = mount(ChatAttachmentInput, { props: { accept: 'image/*' } })

    const paste = (files: File[]) => {
      const event = new Event('paste', { bubbles: true, cancelable: true })

      Object.defineProperty(event, 'clipboardData', { value: { files } })
      wrapper.element.dispatchEvent(event)

      return event
    }

    expect(paste([png, txt]).defaultPrevented).toBe(true)
    expect(wrapper.emitted('select')).toEqual([[[png]]])

    expect(paste([]).defaultPrevented).toBe(false)
    expect(wrapper.emitted('select')).toHaveLength(1)
  })

  it('exposes open and the dragging state to its slot', async () => {
    const wrapper = mount(ChatAttachmentInput, {
      slots: {
        default: ({ isDragging }: { isDragging: boolean }) =>
          h('span', isDragging ? 'dragging' : 'idle'),
      },
    })

    expect(wrapper.text()).toBe('idle')

    await dispatch(wrapper, 'dragenter', [png])

    expect(wrapper.text()).toBe('dragging')
    expect(wrapper.attributes('data-dragging')).toBe('true')
  })
})
