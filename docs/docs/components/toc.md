---
title: Toc
description: A table of contents that follows the heading in view, as a sticky list or as floating marks that open the links on hover.
links:
  source: toc/Toc.vue
  styles: toc/theme.ts
---

## Usage

Pass the headings of the page to the `links` prop, one `{ id, text }` per heading, nested with `children`. The component watches the headings with those ids and marks the links of the ones in view. Clicking a link scrolls its heading to the top of the nearest scrolling container and updates the URL hash.

```ts
import { Toc } from '@hareui/vue'
```

<ComponentPreview name="toc/basic" />

## Anatomy

```vue
<Toc :links="links">
  <template #leading="{ open, ui }" />          <!-- optional: before the title -->
  <template #default="{ open }" />              <!-- optional: replaces the title -->
  <template #trailing="{ open, ui }" />         <!-- optional: replaces the chevron -->
  <template #top="{ links }" />                 <!-- optional: above the links -->
  <template #content="{ links }" />             <!-- optional: replaces the list -->
  <template #link="{ link, active, level }" />  <!-- optional: the text of each link -->
  <template #bottom="{ links }" />              <!-- optional: below the links -->
</Toc>
```

Each link is a `TocLink`:

```ts
type TocLink = {
  id: string // the heading's id
  text: string
  depth?: number // 2 for an h2, informational only
  children?: TocLink[]
  class?: ClassValue
  ui?: { item?; itemWithChildren?; link?; linkText?; panelLink? }
}
```

The ids must exist in the page. Give your headings a `scroll-margin-top` (`scroll-mt-*`) when a sticky header covers them.

### Title

Use the `title` prop to change the heading of the list. Defaults to `On this page`. It is also the accessible name of the `<nav>` and, in the floating variant, of the marks and the panel.

### Slots

- `leading` and `trailing` sit around the title.
- `link` changes the text of each link. It gets `link`, `active` and `level`.
- `top` and `bottom` hold content around the list, such as a "back to top" link. `bottom` is hidden below `lg`.

<ComponentPreview name="toc/slots" />

### Color

Use the `color` prop to change the color of the active links. It defaults to `accent`. The other colors are default, success, warning and danger.

<ComponentPreview name="toc/color" />

### Highlight

Use the `highlight` prop to draw a line along the links, with the active ones highlighted. The segment slides as you scroll.

<ComponentPreview name="toc/highlight" />

Pass an object to change the highlight. `variant: 'circuit'` traces the line along the nesting of the links. `color` sets the color of the active segment, and follows the `color` prop by default.

<ComponentPreview name="toc/highlight-variant" />

### Mobile

Below the `lg` breakpoint, the list collapses behind its title. The title becomes a button that opens and closes it. Bind `v-model:open` to control it, or set `default-open`.

In both layouts the list is sticky in its scroll container. It sits below a `--header-height` you can set on a parent.

<ComponentPreview name="toc/collapsible" device="mobile" />

### Floating

Use `variant="floating"` for a compact table of contents. It shows one short mark per link, with the active one longer and colored.

- Resting the pointer on the marks opens a panel with the links. Leaving both closes it.
- A click pins the panel open.
- `Enter` or `Space` opens it from the keyboard and focuses the active link.
- `Escape` or a press outside closes it.

<ComponentPreview name="toc/floating" />

Nested links get shorter marks and indented panel links. The `top` and `bottom` slots render inside the panel.

<ComponentPreview name="toc/floating-nested" />

### Side

Use the `side` prop to place the floating marks on the `left` or `right` (default) of the content. The marks align to that edge and the panel opens towards the other side.

<ComponentPreview name="toc/floating-side" />

### Trigger

Use `trigger="press"` to open the panel on click only, ignoring hover. Touch input always opens it on tap.

<ComponentPreview name="toc/floating-press" />

### Delays

Use the `delay` prop to set how long, in milliseconds, the pointer must rest on the marks before the panel opens. It defaults to `200`. Use `close-delay` to set how long the panel stays open after the pointer leaves. It defaults to `300`.

<ComponentPreview name="toc/floating-delays" />

## Examples

### Control the open state

Bind `v-model:open` to open or close the panel from outside.

<ComponentPreview name="toc/floating-controlled" />

### Long lists

The panel stops at `400px` (or 60% of the viewport height) and scrolls, keeping the active link centered when it opens.

<ComponentPreview name="toc/floating-long" />

## Customization

### Global theme override

```ts
app.use(
  createHareUI({
    ui: {
      toc: {
        slots: { link: 'text-xs' },
      },
    },
  }),
)
```

## Styling Reference

| `ui` key                    | `data-slot`                          | Description                                                                                    |
| --------------------------- | ------------------------------------ | ---------------------------------------------------------------------------------------------- |
| `root`                      | `toc`                                | The `<nav>`. Carries `data-variant`                                                            |
| `container`                 | `toc-container`                      | Wrapper of the title, list and slots (`list`)                                                  |
| `top` / `bottom`            | `toc-top` / `toc-bottom`             | Wrappers of the `top` and `bottom` slots                                                       |
| `trigger`                   | `toc-trigger`                        | The title row: a collapsible button below `lg`, a static label from `lg` (`list`)              |
| `title`                     | `toc-title`                          | The title text                                                                                 |
| `trailing` / `trailingIcon` | `toc-trailing` / `toc-trailing-icon` | The end of the trigger and its chevron                                                         |
| `content`                   | `toc-content`                        | The list container (`list`)                                                                    |
| `list` / `listWithChildren` | —                                    | Top-level and nested `<ul>`                                                                    |
| `item` / `itemWithChildren` | —                                    | `<li>` without and with children                                                               |
| `link` / `linkText`         | `toc-link` / `toc-link-text`         | Each link of the list and its text. Active links carry `data-active` and `aria-current`        |
| `indicator`                 | `toc-indicator`                      | The highlight line (`highlight`)                                                               |
| `indicatorLine`             | `toc-indicator-line`                 | The inactive part of the `circuit` line                                                        |
| `indicatorActive`           | `toc-indicator-active`               | The active segment                                                                             |
| `marks` / `mark`            | `toc-marks` / `toc-mark`             | The button holding the marks and each mark (`floating`). The active mark carries `data-active` |
| `panel`                     | `toc-panel`                          | The floating panel (a non-modal dialog). Carries `data-state` and `data-side`                  |
| `panelLink`                 | `toc-link`                           | Each link in the floating panel                                                                |

Marks and panel links read their nesting level from `--toc-level`. The active color is `--toc-color`. Transitions are disabled when the user prefers reduced motion.

### CSS Classes

HareUI follows the [BEM](https://getbem.com/) methodology to keep component variants and states reusable and easy to customize. The Toc component uses these CSS classes ([View source styles](https://github.com/alexzvn/hareui/blob/main/packages/vue/src/components/toc/toc.css)):

#### Base Classes

- `.h-toc` - The root, which sets `--toc-color`

#### Element Classes

- `.h-toc__container` - Wrapper of the title, list and slots
- `.h-toc__top` - Wrapper of the `top` slot
- `.h-toc__bottom` - Wrapper of the `bottom` slot, shown from `lg`
- `.h-toc__trigger` - The title row
- `.h-toc__title` - The title text
- `.h-toc__trailing` - The end of the trigger
- `.h-toc__content` - The list container
- `.h-toc__list` - The top-level list
- `.h-toc__sublist` - A nested list
- `.h-toc__item` - An item without children
- `.h-toc__item-with-children` - An item with a nested list
- `.h-toc__link` - A link of the list, muted until active
- `.h-toc__link-text` - The link text
- `.h-toc__indicator` - The highlight line
- `.h-toc__indicator-line` - The inactive part of the `circuit` line
- `.h-toc__indicator-active` - The active segment
- `.h-toc__marks` - The button holding the marks
- `.h-toc__mark` - One mark
- `.h-toc__panel` - The floating panel
- `.h-toc__panel-link` - A link in the floating panel

#### Variant Classes

- `.h-toc--list` - A sticky column
- `.h-toc--floating` - Marks that open a panel
- `.h-toc__marks--left` - Aligns the marks to the start, for `side="left"`

#### Color Classes

- `.h-toc--default` - Foreground for the active link and mark
- `.h-toc--success` - Success for the active link and mark
- `.h-toc--warning` - Warning for the active link and mark
- `.h-toc--danger` - Danger for the active link and mark
- `.h-toc__panel--default` - Foreground for the active panel link
- `.h-toc__panel--success` - Success for the active panel link
- `.h-toc__panel--warning` - Warning for the active panel link
- `.h-toc__panel--danger` - Danger for the active panel link
- `.h-toc__indicator-active--default` - Foreground highlight segment
- `.h-toc__indicator-active--success` - Success highlight segment
- `.h-toc__indicator-active--warning` - Warning highlight segment
- `.h-toc__indicator-active--danger` - Danger highlight segment

The `accent` color adds no class. The panel renders in a portal, so it takes its own color class.

#### Highlight Classes

- `.h-toc--highlight-straight` - A rail beside the links with a sliding segment
- `.h-toc--highlight-circuit` - A line traced along the nesting

#### State Classes

- `.h-toc__link--active` - The link of a heading in view
- `.h-toc__mark--active` - The mark of the current heading, longer and colored
- `.h-toc__bottom--body` - Space above the `bottom` slot when links or `top` come before it
- `.h-toc__panel-link--active` - The panel link of the current heading

With `unstyled`, only one copy of the trigger and list shows, below `lg` and from `lg` up.

The classes sit in `@layer components`, so a utility you pass through `class` or `ui` wins over them.

## API Reference

### Props

<ApiTable component="Toc" kind="props" />

### Slots

<ApiTable component="Toc" kind="slots" />

### Emits

<ApiTable component="Toc" kind="emits" />

## Theme

<ApiTheme component="Toc" />

## Related Components

<RelatedComponents :components="['navigation-menu', 'popover']" />
