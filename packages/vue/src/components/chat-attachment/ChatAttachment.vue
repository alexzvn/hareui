<template>
  <div
    data-slot="chat-attachment"
    :data-variant="resolvedVariant"
    :data-media-type="mediaKind"
    :data-status="status"
    :title="resolvedVariant === 'media' ? fileName : undefined"
    :class="ui.base({ class: 'relative' })"
  >
    <div data-slot="chat-attachment-preview" :class="ui.preview()">
      <slot name="preview" :url="previewUrl" :type="fileType" :variant="resolvedVariant">
        <template v-if="resolvedVariant === 'media' && previewUrl">
          <video
            v-if="mediaKind === 'video'"
            data-slot="chat-attachment-preview-video"
            :src="previewUrl"
            muted
            playsinline
            preload="metadata"
            :class="ui.image()"
          />
          <img
            v-else
            data-slot="chat-attachment-preview-image"
            :src="previewUrl"
            :alt="resolvedAlt"
            :class="ui.image()"
          />
        </template>
        <Spinner
          v-else-if="isUploading"
          data-slot="chat-attachment-spinner"
          size="sm"
          color="current"
          :class="ui.spinner()"
        />
        <span v-else data-slot="chat-attachment-icon" :class="ui.icon()">
          <IconRenderer :icon="icon ?? FORMAT_ICONS[fileKind]" />
        </span>
      </slot>
    </div>
    <div data-slot="chat-attachment-info" :class="ui.info()">
      <slot name="info" :name="fileName" :description="fileDescription">
        <span data-slot="chat-attachment-name" :class="ui.name()">
          <TextShimmer v-if="isUploading" :text="fileName" :class="ui.shimmer()" :ui="SHIMMER_UI" />
          <template v-else>{{ fileName }}</template>
        </span>
        <span v-if="fileDescription" data-slot="chat-attachment-size" :class="ui.size()">{{
          fileDescription
        }}</span>
      </slot>
    </div>
    <div
      v-if="status === 'uploading' && resolvedVariant === 'media'"
      data-slot="chat-attachment-overlay"
      :class="ui.overlay({ class: 'absolute inset-0' })"
    >
      <Spinner size="sm" />
    </div>
    <div
      v-if="status === 'error' && resolvedVariant === 'media'"
      data-slot="chat-attachment-error"
      role="img"
      :aria-label="t('chatAttachment.error')"
      :class="ui.overlay({ class: 'absolute inset-0' })"
    >
      <CircleExclamationIcon :class="ui.errorIcon()" />
    </div>
    <button
      v-if="removable"
      type="button"
      data-slot="chat-attachment-remove"
      :aria-label="t('chatAttachment.remove', { filename: fileName })"
      :class="ui.remove()"
      @click="emit('remove', $event)"
    >
      <XmarkIcon :class="ui.removeIcon()" />
    </button>
  </div>
</template>

<script setup lang="ts">
import type { Component } from 'vue'
import { computed, shallowRef, watchEffect } from 'vue'

import { CircleExclamationIcon } from '@/components/chat-tool/icons'
import { fileExtension, formatFileSize } from '@/components/drop-zone/utils'
import Spinner from '@/components/spinner/Spinner.vue'
import TextShimmer from '@/components/text-shimmer/TextShimmer.vue'
import { useComponentUI } from '@/composables/useComponentUI'
import { useLocale } from '@/composables/useLocale'
import { IconRenderer } from '@/utils/icon'

import { resolveAttachmentName } from './attachmentName'
import type {
  ChatAttachmentEmits,
  ChatAttachmentProps,
  ChatAttachmentSlots,
} from './ChatAttachment.types'
import type { FileKind } from './fileKind'
import { resolveFileKind } from './fileKind'
import {
  FileCodeIcon,
  FileDocumentIcon,
  FileIcon,
  FilePdfIcon,
  FileSpreadsheetIcon,
  FileTextIcon,
  FileZipperIcon,
  FilmstripIcon,
  MusicNoteIcon,
  PictureIcon,
  XmarkIcon,
} from './icons'
import theme from './theme'

const props = withDefaults(defineProps<ChatAttachmentProps>(), { status: 'idle' })
const emit = defineEmits<ChatAttachmentEmits>()
defineSlots<ChatAttachmentSlots>()

const FORMAT_ICONS = {
  image: PictureIcon,
  video: FilmstripIcon,
  audio: MusicNoteIcon,
  pdf: FilePdfIcon,
  document: FileDocumentIcon,
  spreadsheet: FileSpreadsheetIcon,
  archive: FileZipperIcon,
  code: FileCodeIcon,
  text: FileTextIcon,
  file: FileIcon,
} satisfies Record<FileKind, Component>

// Both copies of the shimmered name truncate alike, so the highlight lines up with the visible text
const SHIMMER_UI = { text: 'truncate', highlight: 'truncate' }

const { t } = useLocale()

const fileName = computed(() => resolveAttachmentName(props))
const fileType = computed(() => props.type || props.file?.type || props.part?.mediaType || '')
const fileKind = computed(() => resolveFileKind(fileType.value, fileName.value))
const mediaKind = computed(() => fileType.value.split('/')[0] || undefined)
const isPreviewable = computed(() => mediaKind.value === 'image' || mediaKind.value === 'video')

const resolvedAlt = computed(() => props.alt || fileName.value || t('chatAttachment.image'))

// A `File` has no URL: preview it through an object URL, released when the file changes or the preview unmounts
const objectUrl = shallowRef<string>()

watchEffect((onCleanup) => {
  if (props.url || !props.file || !isPreviewable.value) {
    objectUrl.value = undefined

    return
  }

  const url = URL.createObjectURL(props.file)

  objectUrl.value = url
  onCleanup(() => URL.revokeObjectURL(url))
})

const previewUrl = computed(() => props.url ?? props.part?.url ?? objectUrl.value)

const resolvedVariant = computed(
  () => props.variant ?? (isPreviewable.value && previewUrl.value ? 'media' : 'file'),
)

// A thumbnail dims behind the overlay's spinner instead
const isUploading = computed(() => props.status === 'uploading' && resolvedVariant.value === 'file')

const fileDescription = computed(() => {
  if (props.description !== undefined) return props.description
  if (props.status === 'error') return t('chatAttachment.error')

  const bytes = props.bytes ?? props.file?.size

  if (bytes !== undefined) return formatFileSize(bytes)

  return fileExtension(fileName.value).toUpperCase()
})

const ui = useComponentUI('chatAttachment', {
  theme,
  variantProps: () => ({ variant: resolvedVariant.value, status: props.status }),
  props,
})
</script>
