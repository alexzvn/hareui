---
title: DropZone
description: Takes files by drop or from the file picker, filters them by type and size, and lists their upload state.
links:
  source: drop-zone/DropZone.vue
  styles: drop-zone/theme.ts
---

## Usage

```vue
<script setup lang="ts">
import { DropZone, DropZoneFileItem, DropZoneFileList } from '@hareui/vue'
</script>
```

<ComponentPreview name="drop-zone/basic" />

Bind `v-model` to get the selected files as a `File[]`. DropZone lists them below the area, each with a remove button.

```vue
<template>
  <DropZone v-model="files" label="Drop your receipts here" multiple />
</template>

<script setup lang="ts">
import { DropZone } from '@hareui/vue'
import { ref } from 'vue'

const files = ref<File[]>([])
</script>
```

To show upload progress, listen to `@add` and render your own list in the `#files` slot. Build it with `DropZoneFileList` and `DropZoneFileItem`.

With `multiple`, DropZone keeps every added file in its selection. When you remove a file from your list, call the slot's `removeFile` or update `v-model`. Otherwise the removed file is still submitted with the form.

Set `name` to submit the files with a form. `required` and `validate` take part in form validation.

## Anatomy

DropZone renders three parts: the drop area, a hidden file input and the file list. The area shows an icon, a label, a description and a button that opens the file picker. Its text comes from props, and each part can be replaced with a slot.

```vue
<template>
  <DropZone label="…" description="…" trigger-label="…">
    <template #icon />
    <!-- area icon (default: upload cloud) -->
    <template #label />
    <!-- label content -->
    <template #description />
    <!-- description content -->
    <template #trigger="{ open }" />
    <!-- replaces the picker button -->
    <template #error />
    <!-- FieldError content, rendered when invalid -->
    <template #files="{ files, removeFile }">
      <DropZoneFileList>
        <DropZoneFileItem name="…" :size="…" :status="…" :progress="…">
          <template #icon />
          <!-- replaces the file format icon -->
          <template #name />
          <!-- file name -->
          <template #meta />
          <!-- meta line (default: the formatted size) -->
          <!-- default slot: extra content below the meta line -->
          <template #retry />
          <!-- retry button label -->
          <template #remove />
          <!-- remove button icon -->
        </DropZoneFileItem>
      </DropZoneFileList>
    </template>
  </DropZone>
</template>
```

| `ui` key              | `data-slot`                        | Element                                                             |
| --------------------- | ---------------------------------- | ------------------------------------------------------------------- |
| `base`                | `drop-zone`                        | `<div>` root                                                        |
| `area`                | `drop-zone-area`                   | `<div>` drop target                                                 |
| `focusTarget`         | `drop-zone-focus-target`           | visually hidden `<button>` that makes the area focusable            |
| `icon`                | `drop-zone-icon`                   | `<span>` around the icon                                            |
| `label`               | `drop-zone-label`                  | `<span>` (iff `label` / `#label`)                                   |
| `description`         | `drop-zone-description`            | `<span>` (iff `description` / `#description`)                       |
| `trigger`             | `drop-zone-trigger`                | outline [Button](/docs/components/button) (unless `#trigger`)       |
| `input`               | `drop-zone-input`                  | hidden `<input type="file">`                                        |
| —                     | `field-error`                      | [FieldError](/docs/components/field-error) (while invalid)          |
| `fileList`            | `drop-zone-file-list`              | `<div>` around the file items                                       |
| `fileItem`            | `drop-zone-file-item`              | `<div>` per file                                                    |
| `fileFormatIcon`      | `drop-zone-file-format-icon`       | `<svg>` file shape                                                  |
| `fileFormatIconBadge` | `drop-zone-file-format-icon-badge` | `<div>` extension badge                                             |
| `fileInfo`            | `drop-zone-file-info`              | `<div>` around name, meta and progress                              |
| `fileName`            | `drop-zone-file-name`              | `<span>`                                                            |
| `fileMeta`            | `drop-zone-file-meta`              | `<span>`                                                            |
| `fileProgress`        | `drop-zone-file-progress`          | small [ProgressBar](/docs/components/progress-bar) (iff `progress`) |
| `fileRetryTrigger`    | `drop-zone-file-retry-trigger`     | `<button>` (iff `retryable` and `status="failed"`)                  |
| `fileRemoveTrigger`   | `drop-zone-file-remove-trigger`    | `<button>` (iff `removable`)                                        |

## Examples

### With File List

Keep your own list of uploads and render it in the `#files` slot. Pass `status` and `progress` to each item. A failed item gets a red border. With `retryable`, it also shows a retry button that emits `@retry`.

<ComponentPreview name="drop-zone/with-file-list" />

### Compact File List

`DropZoneFileList` and `DropZoneFileItem` also work on their own, without a drop area. Put your own content, such as a button, in the item's default slot. Here `class` turns the list into divided rows.

<ComponentPreview name="drop-zone/compact-file-list" />

### Disabled

`disabled` ignores drops and disables the picker button.

<ComponentPreview name="drop-zone/disabled" />

### Image Only

`accept` takes the same values as the file input: MIME types like `image/*` and extensions like `.pdf`. Files that don't match are rejected, and the area doesn't highlight while they are dragged over it.

<ComponentPreview name="drop-zone/image-only" />

### Max Size Limit

`max-size` sets the largest file size in bytes. `@reject` receives the files that don't fit. Each one has a `reason` of `type` or `size`.

<ComponentPreview name="drop-zone/max-size-limit" />

### Multiple Files

Without `multiple`, a new file replaces the selection, and when several files are dropped at once only the first is kept. With `multiple`, new files are appended to the `v-model` array.

<ComponentPreview name="drop-zone/multiple-files" />

### Custom Icon

Replace the upload icon with the `#icon` slot.

<ComponentPreview name="drop-zone/custom-icon" />

### Custom Triggers

The `#trigger` slot replaces the picker button. Call its `open` function from any button or link. Its `disabled` value tells you when the zone is disabled.

<ComponentPreview name="drop-zone/custom-triggers" />

## Customization

### Tailwind CSS

Pass classes per part with the `ui` prop. The file keys of a DropZone's `ui` also style the `DropZoneFileItem`s inside it.

```vue
<template>
  <DropZone
    label="Upload a file"
    :ui="{ area: 'rounded-3xl border-solid bg-surface', fileItem: 'rounded-xl bg-surface' }"
  />
</template>
```

### Global Configuration

```ts
app.use(
  createHareUI({
    ui: { dropZone: { slots: { area: 'py-12', fileItem: 'rounded-xl' } } },
  }),
)
```

## Styling Reference

### Slots

- `base` → `[data-slot="drop-zone"]` – root column (`flex flex-col gap-3`)
- `area` → `[data-slot="drop-zone-area"]` – dashed drop target
- `icon` → `[data-slot="drop-zone-icon"]` – icon wrapper. The default icon is `size-8`. A size class on your own icon wins
- `label` → `[data-slot="drop-zone-label"]`
- `description` → `[data-slot="drop-zone-description"]`
- `trigger` → `[data-slot="drop-zone-trigger"]` – the outline button
- `fileList` → `[data-slot="drop-zone-file-list"]` – hidden when empty
- `fileItem` → `[data-slot="drop-zone-file-item"]` – bordered row
- `fileFormatIconBadge` → `[data-slot="drop-zone-file-format-icon-badge"]` – colored by `data-color`
- `fileProgress` → `[data-slot="drop-zone-file-progress"]` – the progress bar

The badge color comes from the file extension: PDF is red, images and spreadsheets green, documents blue, video and audio purple, archives orange, everything else gray. Set `color` on `DropZoneFileItem` to pick one yourself.

### CSS Classes

HareUI follows the [BEM](https://getbem.com/) methodology to keep component variants and states reusable and easy to customize. The DropZone component uses these CSS classes ([View source styles](https://github.com/alexzvn/hareui/blob/main/packages/vue/src/components/drop-zone/drop-zone.css)):

#### DropZone Classes

- `.h-drop-zone` - Root column
- `.h-drop-zone__area` - Dashed drop target
- `.h-drop-zone__icon` - Icon wrapper
- `.h-drop-zone__label` - Area label
- `.h-drop-zone__description` - Area description
- `.h-drop-zone__trigger` - Spacing for the outline button

#### File Classes

DropZoneFileList and DropZoneFileItem use the same block:

- `.h-drop-zone__file-list` - Column of file items, hidden when empty
- `.h-drop-zone__file-item` - Bordered file row
- `.h-drop-zone__file-format-icon` - File icon with the format badge
- `.h-drop-zone__file-format-icon-badge` - Format badge, colored by `data-color`
- `.h-drop-zone__file-info` - Column with the name, details and progress
- `.h-drop-zone__file-name` - File name, truncated
- `.h-drop-zone__file-meta` - Size and status line
- `.h-drop-zone__file-progress` - Spacing for the progress bar
- `.h-drop-zone__file-retry-trigger` - Retry link of a failed file
- `.h-drop-zone__file-remove-trigger` - Remove button

The trigger also carries the [Button classes](/docs/components/button#css-classes), and the progress bar the [ProgressBar classes](/docs/components/progress-bar#css-classes). The classes sit in `@layer components`, so a utility you pass through `class` or `ui` wins over them.

### Interactive States

- **Drop target**: `[data-drop-target="true"]` on the area while accepted files are dragged over it (accent border and background)
- **Focus visible**: `[data-focus-visible="true"]` on the area while its button has keyboard focus (focus ring)
- **Disabled**: `[data-disabled="true"]` on the root and the area (reduced opacity)
- **Invalid**: `[data-invalid="true"]` on the root
- **File status**: `[data-status="uploading|complete|failed"]` on each file item

Items fade in when added and fade out when removed. The other items slide into place. Both animations are skipped when the user prefers reduced motion.

## API Reference

### Props

<ApiTable component="DropZone" kind="props" />

### Slots

<ApiTable component="DropZone" kind="slots" />

### Emits

<ApiTable component="DropZone" kind="emits" />

### DropZoneFileList Props

<ApiTable component="DropZoneFileList" kind="props" />

### DropZoneFileItem Props

<ApiTable component="DropZoneFileItem" kind="props" />

### DropZoneFileItem Slots

<ApiTable component="DropZoneFileItem" kind="slots" />

### DropZoneFileItem Emits

<ApiTable component="DropZoneFileItem" kind="emits" />

## Theme

<ApiTheme component="DropZone" />

## Accessibility

- The area holds a visually hidden button, labelled by the label and described by the description.
- <kbd>Tab</kbd> focuses that button and rings the area. <kbd>Enter</kbd> or <kbd>Space</kbd> opens the file picker.
- Pasting files while the area is focused adds them, like a drop.
- The picker button is a regular button, and the file input stays out of the tab order.
- `invalid` sets `aria-invalid="true"` on the area button and the input. The error is announced through `role="alert"`.
- Each remove button is labelled "Remove" plus the file name, and each progress bar "Upload progress for" plus the file name.

## Related Components

<RelatedComponents :components="['button', 'progress-bar', 'field-error', 'form']" />
