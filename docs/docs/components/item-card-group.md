---
title: ItemCardGroup
description: Groups ItemCards on one divided surface or in a grid, with an optional heading.
links:
  source: item-card-group/ItemCardGroup.vue
  styles: item-card-group/theme.ts
---

## Usage

Put [ItemCards](./item-card) in the default slot. In the default `list` layout they share the group's surface, with a divider between neighbouring cards.

```ts
import { ItemCard, ItemCardGroup } from '@hareui/vue'
```

<ComponentPreview name="item-card-group/basic" />

## Anatomy

```vue
<ItemCardGroup title="…" description="…">
  <template #header />      <!-- optional: replaces the title and description -->
  <template #title />       <!-- optional: replaces the title text -->
  <template #description /> <!-- optional: replaces the description text -->
  <ItemCard />
  <ItemCard />
</ItemCardGroup>
```

The group renders a `div` with `role="group"`. The title is an `h3`.

## Examples

### With a Heading

<ComponentPreview name="item-card-group/header" />

### Variants

Use the `variant` prop to change the group's surface. It takes the same values as the [ItemCard variants](./item-card#variants),
and the cards inside take it as their default.

<ComponentPreview name="item-card-group/variants" />

### Grid

`layout="grid"` puts the cards in columns, each on its own raised surface. The group itself has no surface in this
layout. This example drops to one column on phones, as described in [Columns](#columns).

<ComponentPreview name="item-card-group/grid" />

### Columns

Use `columns` to set two (the default) or three grid columns. The count holds at every screen width, so add a
responsive class to use fewer columns on phones. This example passes `class="max-sm:grid-cols-1"`.

<ComponentPreview name="item-card-group/grid-columns" />

### Links

Cards with `href`, `to` or a `@click` listener highlight on hover across the full width of the group.

<ComponentPreview name="item-card-group/pressable" />

### Sections

Stack several groups to split a settings page into sections.

<ComponentPreview name="item-card-group/sections" />

## Accessibility

- The group has `role="group"`. Its title names it and its description describes it.
- Without a title, give the group an `aria-label`.

## Styling Reference

### CSS Classes

HareUI follows the [BEM](https://getbem.com/) methodology to keep component variants and states reusable and easy to customize. The ItemCardGroup component uses these CSS classes ([View source styles](https://github.com/alexzvn/hareui/blob/main/packages/vue/src/components/item-card-group/item-card-group.css)):

#### Base & Element Classes

- `.h-item-card-group` - Rounded group
- `.h-item-card-group__header` - Header with the title and description
- `.h-item-card-group__title` - Title, 14px semibold
- `.h-item-card-group__description` - Description, 12px muted

#### Variant Classes

- `.h-item-card-group--default` - Raised surface
- `.h-item-card-group--secondary` - Secondary surface, with faded dividers and separators
- `.h-item-card-group--tertiary` - Tertiary surface, with faded dividers and separators
- `.h-item-card-group--outline` - Bordered, transparent background
- `.h-item-card-group--transparent` - No surface and no radius

#### Layout Classes

- `.h-item-card-group--list` - One surface, with a 1px divider between cards
- `.h-item-card-group--grid` - Columns from `--item-card-group-columns`, 12px apart, with no surface of its own
- `.h-item-card-group__header--grid` - Header spanning every column

The classes sit in `@layer components`, so a utility you pass through `class` or `ui` wins over them.

## API Reference

### Props

<ApiTable component="ItemCardGroup" kind="props" />

### Slots

<ApiTable component="ItemCardGroup" kind="slots" />

## Theme

<ApiTheme component="ItemCardGroup" />
