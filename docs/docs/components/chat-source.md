---
title: Chat Source
description: Citation chips for the pages and documents an answer cites, and a collapsible list of them.
links:
  source: chat-source/ChatSource.vue
  styles: chat-source/theme.ts
---

## Usage

Pass a `source-url` or `source-document` part to `ChatSource`, or describe the source with `href` and `title`. A URL source links to the page in a new tab. Give it a `favicon` to show before the title.

```ts
import { ChatSource, ChatSources } from '@hareui/vue'
```

<ComponentPreview name="chat-source/basic" />

## Anatomy

```vue
<ChatSource :part="part">
  <template #icon />     <!-- optional: the favicon -->
  <template #default />  <!-- optional: the title -->
  <template #preview />  <!-- optional: the hover preview -->
</ChatSource>

<ChatSources :sources="sources">
  <template #label="{ count }" />           <!-- optional: the trigger text -->
  <template #source="{ source, index }" />  <!-- optional: one chip -->
</ChatSources>
```

These props override the part, or describe a source by hand:

- `href`
- `title`
- `description`
- `favicon`
- `type`

## Examples

### Single source

Without a `title`, the chip shows the page's domain. Without a `favicon`, it shows the domain's first letter.

<ComponentPreview name="chat-source/single" />

### Source list

`ChatSources` collects the sources of an answer behind a trigger that counts them. Click it to show the chips.

<ComponentPreview name="chat-source/sources" />

### Stacked favicons

`max-favicons` stacks up to that many favicons in the trigger, and `label` replaces its text.

<ComponentPreview name="chat-source/favicons" />

### Hover preview

With a `description`, hovering or focusing the chip shows a card with the domain, title and description. Set `preview` to turn it on or off yourself. Screen readers hear the description with the chip, preview or not.

<ComponentPreview name="chat-source/preview" />

### Custom chip

The `#icon` slot replaces the favicon and `#default` the title, here for numbered citations that still preview their source on hover.

<ComponentPreview name="chat-source/custom" />

### Documents

A document source isn't a link: it shows a file icon and its title, or its file name.

<ComponentPreview name="chat-source/document" />

## Styling Reference

### CSS Classes

HareUI follows the [BEM](https://getbem.com/) methodology to keep component variants and states reusable and easy to customize. The ChatSource and ChatSources components use these CSS classes ([View source styles](https://github.com/alexzvn/hareui/blob/main/packages/vue/src/components/chat-source/chat-source.css)):

#### Base Classes

- `.h-chat-source` - The inline wrapper of one source
- `.h-chat-sources` - The collapsible list of sources

#### ChatSource Element Classes

- `.h-chat-source__trigger` - The pill chip
- `.h-chat-source__icon` - The document icon
- `.h-chat-source__favicon` - A favicon on a white disc, in the chip and the preview
- `.h-chat-source__icon-fallback` - The domain's initial when there is no favicon
- `.h-chat-source__title` - The chip's text
- `.h-chat-source__preview` - The hover preview popover
- `.h-chat-source__preview-dialog` - The preview's dialog
- `.h-chat-source__preview-link` - The preview card
- `.h-chat-source__preview-header` - The favicon and domain row
- `.h-chat-source__preview-domain` - The domain
- `.h-chat-source__preview-title` - The page title
- `.h-chat-source__preview-description` - The description

#### ChatSource Modifier Classes

- `.h-chat-source--link` - A source with a link. The chip lights up on hover.

#### ChatSources Element Classes

- `.h-chat-sources__heading` - The heading around the trigger
- `.h-chat-sources__trigger` - The button that opens the list
- `.h-chat-sources__label` - The favicons and the count
- `.h-chat-sources__favicons` - The overlapping favicons
- `.h-chat-sources__favicon` - One favicon
- `.h-chat-sources__indicator` - The chevron
- `.h-chat-sources__content` - The collapsible panel
- `.h-chat-sources__body` - The panel's padding
- `.h-chat-sources__list` - The wrapping row of chips

The classes sit in `@layer components`, so a utility you pass through `class` or `ui` wins over them.

## API

### ChatSource props

<ApiTable component="ChatSource" kind="props" />

### ChatSource slots

<ApiTable component="ChatSource" kind="slots" />

### ChatSources props

<ApiTable component="ChatSources" kind="props" />

### ChatSources slots

<ApiTable component="ChatSources" kind="slots" />

### ChatSources emits

<ApiTable component="ChatSources" kind="emits" />

## Theme

<ApiTheme component="ChatSource" />
