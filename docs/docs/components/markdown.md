---
title: Markdown
description: Renders markdown as Vue elements, and keeps up with text that is still streaming in.
links:
  source: markdown/Markdown.vue
  styles: markdown/theme.ts
---

## Usage

Pass GitHub Flavored Markdown to `value`. It renders as Vue elements: headings, paragraphs, lists and task lists, tables, quotes, links, images and code. Fenced code shows in a [CodeBlock](/docs/components/code-block), highlighted when `shiki` is installed.

```ts
import { Markdown } from '@hareui/vue/markdown'
```

<ComponentPreview name="markdown/basic" />

### Installation

Import Markdown from `@hareui/vue/markdown`. It parses with `marked`. Install the peer dependency:

::: code-group

```bash [npm]
npm i marked
```

```bash [pnpm]
pnpm add marked
```

```bash [yarn]
yarn add marked
```

```bash [bun]
bun add marked
```

:::

## Anatomy

```vue
<Markdown value="**Hello**" :streaming="false" :components="{ a: MyLink }" />
```

## Streaming

Set `streaming` while the text is still arriving. Only the block being written re-renders. Syntax still open on its last line shows as if it were closed, such as `**bol` or a link whose URL hasn't arrived. The root is marked `aria-busy` until `streaming` turns off.

Press Replay to stream the answer again. A `ChatLoader` shows until the first characters arrive.

<ComponentPreview name="markdown/streaming" />

## Chat messages

Render a message's text parts with Markdown through the `#text` slot of [ChatMessage](/docs/components/chat-message). The copy action still copies the markdown source.

Set `heading-offset` so the message's headings sit below the page's own. With 2, a level-1 heading renders as `h3` and a level-3 one as `h5`, never past `h6`. Each heading keeps the size of its source level.

<ComponentPreview name="markdown/chat-message" />

## Custom components

`components` replaces any element with your own component, keyed by tag. The component gets the element's attributes as props and its content as the default slot, without the theme classes. A `pre` override replaces fenced code. It receives `code`, `lang` and `meta`.

The demo opens links in a new tab, turns images into captioned figures and shows code with a file name. The file name comes from `title=prices.ts` in the fence, which arrives in `meta`.

<ComponentPreview name="markdown/custom-components" />

## Styling

`ui` restyles any tag by its key, and `base` styles the root. This side panel shrinks the text, the headings and the gaps between blocks.

<ComponentPreview name="markdown/compact" />

## Safety

Raw HTML in the source shows as text, so it can't add scripts or event handlers. Links and images keep only relative URLs and these schemes:

- `http` and `https`
- `mailto` and `tel`

Any other scheme, such as `javascript:` or `data:`, is dropped, even when written with character references.

## Styling Reference

### CSS Classes

HareUI follows the [BEM](https://getbem.com/) methodology to keep component variants and states reusable and easy to customize. The Markdown component uses these CSS classes ([View source styles](https://github.com/alexzvn/hareui/blob/main/packages/vue/src/components/markdown/markdown.css)):

#### Base Classes

- `.h-markdown` - The root, in 14px text

#### Element Classes

- `.h-markdown__h1` - A level 1 heading
- `.h-markdown__h2` - A level 2 heading
- `.h-markdown__h3` - A level 3 heading
- `.h-markdown__h4` - A level 4 heading
- `.h-markdown__h5` - A level 5 heading
- `.h-markdown__h6` - A level 6 heading
- `.h-markdown__p` - A paragraph
- `.h-markdown__a` - A link
- `.h-markdown__code` - Inline code
- `.h-markdown__pre` - The space around a code block
- `.h-markdown__ul` - A bulleted list
- `.h-markdown__ol` - A numbered list
- `.h-markdown__li` - A list item, without its bullet when it's a task
- `.h-markdown__input` - The checkbox of a task item
- `.h-markdown__blockquote` - A quote
- `.h-markdown__hr` - A horizontal rule
- `.h-markdown__table-wrapper` - Scrolls a wide table
- `.h-markdown__table` - A table
- `.h-markdown__th` - A header cell
- `.h-markdown__td` - A body cell

A heading keeps the class of its source level, which it carries as `data-level`. So `heading-offset` changes the tag but not the size. Code blocks render as CodeBlock, with its own classes.

The classes sit in `@layer components`, so a utility you pass through `class` or `ui` wins over them.

## API

### Markdown props

<ApiTable component="Markdown" kind="props" />

## Theme

<ApiTheme component="Markdown" />
