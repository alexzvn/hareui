---
title: CommandPalette
description: Type to filter grouped actions, run them from the keyboard, pick one or many, and step into sub-lists.
links:
  source: command-palette/CommandPalette.vue
  styles: command-palette/theme.ts
---

## Usage

The CommandPalette renders inline. Put it in a [Modal](./modal) for a `⌘K`-style launcher, or in a [Popover](./popover) for a searchable picker.

```ts
import { CommandPalette } from '@hareui/vue/command-palette'
```

CommandPalette ships from the `@hareui/vue/command-palette` entry, not the package root. It searches with the `fuse.js` peer dependency:

::: code-group

```bash [npm]
npm i fuse.js
```

```bash [pnpm]
pnpm add fuse.js
```

```bash [yarn]
yarn add fuse.js
```

```bash [bun]
bun add fuse.js
```

:::

<ComponentPreview name="command-palette/default" />

## Anatomy

```vue
<CommandPalette :groups="groups">
  <template #header />               <!-- optional: above the input -->
  <template #back="{ onBack }" />    <!-- optional: replaces the back button of nested lists -->
  <template #close />                <!-- optional: end of the input -->
  <template #group-label="{ group }" /> <!-- optional: group headings -->
  <template #item="{ item }" />      <!-- optional: also #item-leading, -label, -description, -trailing -->
  <template #empty="{ searchTerm }" /> <!-- optional: nothing matched -->
  <template #footer />               <!-- optional: under the list -->
</CommandPalette>
```

## Groups

Pass `groups` as an array. Each group has a unique `id`, its `items` and an optional `label`. An item shows its `label` and can add:

- `prefix` and `suffix` text around the label, and a `description` below it
- a leading `icon`, `avatar` or `chip` (a status dot)
- `kbds`, keyboard shortcuts at the end

Icons are components or icon classes.

<ComponentPreview name="command-palette/inline" />

## Widths

`size` caps the width:

- `sm`: 384px
- `md`: 512px, the default
- `lg`: 576px

The input and the rows look the same at every size.

<ComponentPreview name="command-palette/widths" />

## In a Modal

Put the palette in a Modal's `#content` slot and close the Modal on `update:model-value`. Give the dialog the same max width as the palette's `size`, so the palette fills it edge to edge. Here that is `max-w-xl` for `lg`. Use the `#header`, `#close` and `#footer` slots for breadcrumbs, an Esc hint or keyboard hints. Set `:icon="false"` to hide the search icon.

<ComponentPreview name="command-palette/in-modal" />

## Status rows and shortcuts

- `chip`: a leading status dot.
- `description`: a second line.
- `kbds`: a shortcut on the right. Modifier names such as `command`, `shift` or `enter` render as their symbols.

<ComponentPreview name="command-palette/status" />

## Row slots

The `#item-leading` and `#item-trailing` slots replace the icon and the trailing content of every row.

<ComponentPreview name="command-palette/row-slots" />

## Custom styles

The `ui` prop restyles any slot: here a larger input, square rows with an accent bar, and plain shortcuts.

<ComponentPreview name="command-palette/custom-styles" />

## Preview panel

`@highlight` reports the highlighted item, so a panel next to the list can preview it.

<ComponentPreview name="command-palette/preview-panel" />

## Filters and section actions

Content in `#header` sits above the input. A group with a `slot` gets its own `#<slot>-group-label` heading slot.

<ComponentPreview name="command-palette/filters" />

## Backdrops

The Modal's `variant` sets the backdrop. Pick `opaque`, `blur` or `transparent`.

<ComponentPreview name="command-palette/backdrops" />

## In a Popover

With `multiple` and `v-model`, the palette works as a searchable multi-select. `value-key` stores one field of each item instead of the item.

<ComponentPreview name="command-palette/popover" />

## Nested lists

An item with `children` opens them in place of the groups, with its own `placeholder`. The back button or `Backspace` in an empty input goes back.

<ComponentPreview name="command-palette/nested" />

## Loading results

Bind `v-model:search-term`, fetch the results yourself, set `loading` while they arrive, and mark the group `ignoreFilter` so the palette shows them as they are.

<ComponentPreview name="command-palette/loading" />

## Highlighting matches

Set `fuse.fuseOptions.includeMatches` to mark the matched characters in labels and descriptions.

<ComponentPreview name="command-palette/highlight" />

## Long lists

`virtualize` renders only the visible rows. All groups then show as one list, without headings. Raise `fuse.resultLimit` (12 by default) to search more than 12 items.

<ComponentPreview name="command-palette/virtualize" />

## Custom slots

Set `slot` on an item or group to give it its own slots:

- `#<slot>-leading` and `#<slot>-trailing` for either end of an item
- `#<slot>-label` and `#<slot>-description` for its text
- `#<slot>` for the whole item
- `#<slot>-group-label` for a group's heading

Items with `href` or `to` render as links.

<ComponentPreview name="command-palette/custom-slot" />

## Styling Reference

### CSS Classes

HareUI follows the [BEM](https://getbem.com/) methodology to keep component variants and states reusable and easy to customize. The CommandPalette component uses these CSS classes ([View source styles](https://github.com/alexzvn/hareui/blob/main/packages/vue/src/components/command-palette/command-palette.css)):

#### Base Classes

- `.h-command-palette` - A column, 512px at most

#### Element Classes

- `.h-command-palette__header` - The row above the search field
- `.h-command-palette__input` - The search row
- `.h-command-palette__input-field` - The search field
- `.h-command-palette__content` - Holds the list
- `.h-command-palette__viewport` - The scrolling list
- `.h-command-palette__group` - One group
- `.h-command-palette__label` - A group heading
- `.h-command-palette__empty` - The empty state
- `.h-command-palette__footer` - The bottom bar
- `.h-command-palette__item` - One item, filled while `data-highlighted`
- `.h-command-palette__item-wrapper` - Holds the item label and description
- `.h-command-palette__item-label` - The item label
- `.h-command-palette__item-label-prefix` - The text before the label
- `.h-command-palette__item-label-base` - The label text
- `.h-command-palette__item-label-suffix` - The muted text after the label
- `.h-command-palette__item-description` - The item description
- `.h-command-palette__item-trailing` - The end of the item
- `.h-command-palette__item-trailing-kbds` - The item shortcut, from `sm`

#### Size Classes

- `.h-command-palette--sm` - 384px at most
- `.h-command-palette--lg` - 576px at most

The `md` size adds no class.

#### State Classes

- `.h-command-palette__item--active` - An item with `active: true`

Icons, the back and close buttons, avatars, chips and shortcut keys keep utilities on their own component classes.

The classes sit in `@layer components`, so a utility you pass through `class` or `ui` wins over them.

## API

### CommandPalette Props

<ApiTable component="CommandPalette" kind="props" />

### CommandPalette Slots

<ApiTable component="CommandPalette" kind="slots" />

### CommandPalette Emits

<ApiTable component="CommandPalette" kind="emits" />

## Theme

<ApiTheme component="CommandPalette" />
