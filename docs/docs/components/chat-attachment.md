---
title: Chat Attachment
description: Previews of the files attached to a message or a composer, and a helper that picks, drops and pastes them.
links:
  source: chat-attachment/ChatAttachment.vue
  styles: chat-attachment/theme.ts
---

## Usage

`ChatAttachment` previews one file: a `file` part of a message, or a picked `File`.

- Images and videos with a preview show as thumbnails (the `media` variant).
- Other files show as a card with an icon, the name and the size (the `file` variant).

`ChatAttachmentGroup` lays several attachments out in a wrapping row. Give it a message's `parts`, the composer's `files`, or `items` with the props of each attachment.

```ts
import {
  ChatAttachment,
  ChatAttachmentGroup,
  ChatAttachmentInput,
  useChatAttachmentInput,
} from '@hareui/vue'
```

<ComponentPreview name="chat-attachment/basic" />

## Anatomy

```vue
<ChatAttachment :part="part">
  <template #preview="{ url, type, variant }" /> <!-- thumbnail or icon -->
  <template #info="{ name, description }" />     <!-- name and size -->
</ChatAttachment>
```

Picked files preview through an object URL, released when the file changes or the attachment unmounts. A thumbnail shows its name on hover.

### Grouped

The icon follows the file's format: PDF, document, spreadsheet, archive, code, text, image, video or audio. It comes from the media type, or from the extension when the type is missing. Set `icon` to use your own. Pass `bytes` so each card shows a size, or the card falls back to the extension.

<ComponentPreview name="chat-attachment/grouped" />

### Status and removal

Set `status="uploading"` while a file uploads. A file card shows a spinner in place of its icon and shimmers its name. A thumbnail dims behind a spinner. Set `status="error"` to mark a failed upload: a file card says "Upload failed" under its name, and a thumbnail shows an error icon. Put what to do in `description`.

`removable` adds a remove button that emits `remove`. In a group, each item can set its own `status` and `removable`, and `remove` passes its index and the item. Focus then moves to the next remove button, or the previous one. When the last attachment goes, the group emits `empty` so you can focus the composer.

<ComponentPreview name="chat-attachment/status" />

### In a message

[ChatMessage](/docs/components/chat-message) renders each file part of a message as a `ChatAttachment` in the bubble. Use its `#file` slot to render them another way.

<ComponentPreview name="chat-attachment/message" />

### Composer

[PromptInput](/docs/components/prompt-input) shows its `v-model:files` as attachments. To show upload progress, render them yourself in its `#files` slot with `items` that carry a `status`.

<ComponentPreview name="chat-attachment/composer" />

### Custom composer

`ChatAttachmentInput` wraps a composer of your own and emits the files the user adds as `select`. It accepts files dropped on it, pasted into it, or chosen in the picker. Call the slot's `open` to show the picker. Only files that match `accept` get through. The rest come out as `reject`, with the reason `accept`. With `multiple` off, the files after the first come out with the reason `multiple`. Tell the user why they weren't added.

The slot's `isDragging` is `true` while files are over the composer. Use it to show where to drop.

To build this into your own component, use `useChatAttachmentInput`. Its `onSelect` option gets the accepted files, and `onReject` gets the rest with the reason. It returns:

- `open`: shows the file picker.
- `isDragging`: whether files are over the drop zone.
- `dropzone`: drop listeners. Bind them with `v-bind="dropzone"`.
- `onPaste`: a paste listener.

<ComponentPreview name="chat-attachment/custom-composer" />

## Styling Reference

### CSS Classes

HareUI follows the [BEM](https://getbem.com/) methodology to keep component variants and states reusable and easy to customize. The ChatAttachment and ChatAttachmentGroup components use these CSS classes ([View source styles](https://github.com/alexzvn/hareui/blob/main/packages/vue/src/components/chat-attachment/chat-attachment.css)):

#### Base Classes

- `.h-chat-attachment` - One attachment, a file card by default
- `.h-chat-attachment-group` - The wrapping row of attachments

#### Element Classes

- `.h-chat-attachment__preview` - The thumbnail or the file icon
- `.h-chat-attachment__image` - The thumbnail image or video
- `.h-chat-attachment__icon` - The file type icon
- `.h-chat-attachment__info` - The name and size
- `.h-chat-attachment__name` - The file name
- `.h-chat-attachment__shimmer` - The shimmering name while uploading
- `.h-chat-attachment__size` - The size, the type or the error
- `.h-chat-attachment__remove` - The remove button
- `.h-chat-attachment__remove-icon` - The remove button's icon
- `.h-chat-attachment__overlay` - The dimming layer over an uploading or failed thumbnail
- `.h-chat-attachment__error-icon` - The danger icon of a failed thumbnail

#### Variant Classes

- `.h-chat-attachment--media` - A 64px square thumbnail

#### Status Classes

- `.h-chat-attachment--error` - A failed upload, with a danger border

The `file` variant and the `idle` and `uploading` statuses add no class. With `unstyled`, the overlays stay over the attachment and the group's announcements stay hidden on screen.

The classes sit in `@layer components`, so a utility you pass through `class` or `ui` wins over them.

## Accessibility

- A group announces each upload step once: "Uploading roadmap.pdf", "roadmap.pdf uploaded", "Upload of roadmap.pdf failed". Attachments that arrive already uploaded, such as a message's, stay quiet.
- The remove button is labelled with the file name, such as "Remove roadmap.pdf". After a removal, focus moves to the next remove button, or the previous one.
- A thumbnail's image uses `alt`, else the file name, else "Image attachment". It's never left empty.

## API

### ChatAttachment props

<ApiTable component="ChatAttachment" kind="props" />

### ChatAttachment slots

<ApiTable component="ChatAttachment" kind="slots" />

### ChatAttachment emits

<ApiTable component="ChatAttachment" kind="emits" />

### ChatAttachmentGroup props

<ApiTable component="ChatAttachmentGroup" kind="props" />

### ChatAttachmentGroup slots

<ApiTable component="ChatAttachmentGroup" kind="slots" />

### ChatAttachmentGroup emits

<ApiTable component="ChatAttachmentGroup" kind="emits" />

### ChatAttachmentInput props

<ApiTable component="ChatAttachmentInput" kind="props" />

### ChatAttachmentInput slots

<ApiTable component="ChatAttachmentInput" kind="slots" />

### ChatAttachmentInput emits

<ApiTable component="ChatAttachmentInput" kind="emits" />

## Theme

<ApiTheme component="ChatAttachment" />
