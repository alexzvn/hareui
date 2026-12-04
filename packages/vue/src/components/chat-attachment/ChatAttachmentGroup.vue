<template>
  <div ref="root" data-slot="chat-attachment-group" :class="ui.base()">
    <slot>
      <ChatAttachment
        v-for="(entry, index) in entries"
        :key="entry.key"
        v-bind="entry.attachment"
        :variant="entry.attachment.variant ?? variant"
        :removable="entry.attachment.removable ?? removable"
        @remove="onRemove(index, entry.item)"
      />
    </slot>
    <span
      data-slot="chat-attachment-group-live"
      aria-live="polite"
      :class="ui.live({ class: 'sr-only' })"
      >{{ announcement }}</span
    >
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useTemplateRef, watch } from 'vue'

import { useComponentUI } from '@/composables/useComponentUI'
import { useLocale } from '@/composables/useLocale'
import type { ChatFilePart } from '@/types/chat'

import { resolveAttachmentName } from './attachmentName'
import type { ChatAttachmentProps, ChatAttachmentStatus } from './ChatAttachment.types'
import ChatAttachment from './ChatAttachment.vue'
import type {
  ChatAttachmentGroupEmits,
  ChatAttachmentGroupProps,
  ChatAttachmentGroupSlots,
} from './ChatAttachmentGroup.types'
import groupTheme from './groupTheme'

const props = defineProps<ChatAttachmentGroupProps>()
const emit = defineEmits<ChatAttachmentGroupEmits>()
defineSlots<ChatAttachmentGroupSlots>()

const { t } = useLocale()

type Entry = {
  key: string
  attachment: ChatAttachmentProps
  item: ChatFilePart | File | ChatAttachmentProps
}

const entries = computed<Entry[]>(() => [
  ...(props.parts ?? []).map((part, index) => ({
    key: `part-${index}-${part.url}`,
    attachment: { part },
    item: part,
  })),
  ...(props.files ?? []).map((file, index) => ({
    key: `file-${index}-${file.name}`,
    attachment: { file },
    item: file,
  })),
  ...(props.items ?? []).map((item, index) => ({
    key: `item-${index}-${item.name ?? item.file?.name ?? item.part?.url ?? item.url}`,
    attachment: item,
    item,
  })),
])

const ui = useComponentUI('chatAttachmentGroup', {
  theme: groupTheme,
  variantProps: () => ({}),
  props,
})

const REMOVE_SELECTOR = '[data-slot=chat-attachment-remove]'

const root = useTemplateRef<HTMLElement>('root')

const getRemoveButtons = () =>
  Array.from(root.value?.querySelectorAll<HTMLElement>(REMOVE_SELECTOR) ?? [])

const onRemove = (index: number, item: Entry['item']) => {
  const buttons = getRemoveButtons()
  const position = buttons.findIndex((button) => button === document.activeElement)

  emit('remove', index, item)

  if (buttons.length === 1) {
    emit('empty')

    return
  }

  const removed = buttons[position]

  if (!removed) return

  nextTick(() => {
    if (removed.isConnected) return

    const rest = getRemoveButtons()
    const nextButton = rest[position] ?? rest[position - 1]
    nextButton?.focus()
  })
}

const STATUS_MESSAGES = {
  uploading: 'chatAttachment.uploading',
  idle: 'chatAttachment.uploaded',
  error: 'chatAttachment.failed',
} as const satisfies Record<ChatAttachmentStatus, string>

const getTrackKey = (attachment: ChatAttachmentProps) =>
  attachment.file ?? attachment.part ?? resolveAttachmentName(attachment)

const getStatusMessage = (status: ChatAttachmentStatus, previous?: ChatAttachmentStatus) => {
  if (status === previous) return undefined
  if (status === 'idle' && previous !== 'uploading') return undefined

  return STATUS_MESSAGES[status]
}

const announcement = ref('')
let statuses = new Map<unknown, ChatAttachmentStatus>()

const announce = (list: Entry[]) => {
  const next = new Map<unknown, ChatAttachmentStatus>()

  const messages = list.flatMap(({ attachment }) => {
    const key = getTrackKey(attachment)
    const status = attachment.status ?? 'idle'
    const message = getStatusMessage(status, statuses.get(key))

    next.set(key, status)

    return message ? [t(message, { filename: resolveAttachmentName(attachment) })] : []
  })

  statuses = next

  if (messages.length) announcement.value = messages.join('. ')
}

watch(
  () => entries.value.map(({ attachment }) => attachment.status),
  () => announce(entries.value),
)

const MOUNT_ANNOUNCE_DELAY = 100
let mountTimer: ReturnType<typeof setTimeout> | undefined

onMounted(() => {
  mountTimer = setTimeout(() => announce(entries.value), MOUNT_ANNOUNCE_DELAY)
})

onBeforeUnmount(() => clearTimeout(mountTimer))
</script>
