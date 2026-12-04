---
title: ItemCard
description: A row with an icon, a title, a description and a trailing action such as a button, a switch or a select.
links:
  source: item-card/ItemCard.vue
  styles: item-card/theme.ts
---

## Usage

Set the `icon`, `title` and `description` props. Put a control in the `#action` slot.

```ts
import { ItemCard } from '@hareui/vue'
```

<ComponentPreview name="item-card/basic" />

## Anatomy

```vue
<ItemCard :icon="icon" title="…" description="…">
  <template #icon />        <!-- optional: the content of the icon box -->
  <template #title />       <!-- optional: replaces the title text -->
  <template #description /> <!-- optional: replaces the description text -->
  <template #action />      <!-- optional: trailing content -->
  <!-- optional default slot: extra content under the description -->
</ItemCard>
```

The card renders a `div` with the icon box, the text and the action in a row. The title and the description stay on
one line each and end with an ellipsis when they don't fit. `icon` takes a component or an icon class.

## Examples

### Variants

Use the `variant` prop to change the surface:

- `default`: raised, with a shadow
- `secondary`: tinted, flat
- `tertiary`: a deeper tint, flat
- `outline`: a border only
- `transparent`: no surface

Inside an [ItemCardGroup](./item-card-group) the card takes the group's variant unless it sets its own.

<ComponentPreview name="item-card/variants" />

### Title only

Without a description the title is centred on the icon.

<ComponentPreview name="item-card/title-only" />

### Without icon

Leave out `icon` and the `#icon` slot and the text starts at the edge of the card.

<ComponentPreview name="item-card/without-icon" />

### With a switch

<ComponentPreview name="item-card/with-switch" />

### With a select

An [InlineSelect](./inline-select) fits the action slot, with single or multiple selection.

<ComponentPreview name="item-card/with-select" />

### Links and buttons

- With `to` or `href` the title renders a link, through `RouterLink` when the app has vue-router.
- With a `@click` listener the title renders a `button`. The card itself stays the `as` element, a `div` by default.

Either way the link or button stretches over the whole card. The card gets a hover and press highlight and a focus ring.

The `#action` slot sits above it, so it can still hold a switch, a select or a button. Clicking them doesn't press the card.
A disabled card never navigates or calls `@click`.

<ComponentPreview name="item-card/pressable" />

### A stack of cards

Separate cards with a gap for a list where every row stands on its own. To share one surface with dividers, use an [ItemCardGroup](./item-card-group).

<ComponentPreview name="item-card/stack" />

### Rich title

The `#title` slot can hold more than text, such as a [Chip](./chip).

<ComponentPreview name="item-card/rich-title" />

### Custom icon box

Restyle the icon box with `ui.icon` and fill it with the `#icon` slot. The action slot can hold any layout.

<ComponentPreview name="item-card/custom-icon" />

## Accessibility

- The icon is decorative and hidden from screen readers.
- A card with `href` or `to` holds a link. A card with a `@click` listener holds a button.
- The link or button is named by the title, described by the description and reached with Tab.
- Without a title, an `aria-label` or `aria-labelledby` on the card moves to the link or button and names it. Failing that, the description names it.
- A card with no name at all renders no link or button, since it would be a control with no accessible name.
- Controls in the `#action` slot are separate tab stops, never nested inside the link or button.
- Give a control in the `#action` slot its own `aria-label`, as the switch and select examples do.

## Styling Reference

### CSS Classes

HareUI follows the [BEM](https://getbem.com/) methodology to keep component variants and states reusable and easy to customize. The ItemCard component uses these CSS classes ([View source styles](https://github.com/alexzvn/hareui/blob/main/packages/vue/src/components/item-card/item-card.css)):

#### Base & Element Classes

- `.h-item-card` - Rounded row with 12px gaps
- `.h-item-card__icon` - 36px icon box
- `.h-item-card__content` - Column with the title and description
- `.h-item-card__title` - Title, 14px, truncated
- `.h-item-card__description` - Description, 12px muted, truncated
- `.h-item-card__action` - Trailing action

#### Variant Classes

- `.h-item-card--default` - Raised surface
- `.h-item-card--secondary` - Secondary surface
- `.h-item-card--tertiary` - Tertiary surface
- `.h-item-card__icon--secondary` - Translucent icon box on a secondary card
- `.h-item-card__icon--tertiary` - Translucent icon box on a tertiary card
- `.h-item-card--outline` - Bordered, transparent background
- `.h-item-card--transparent` - No surface

#### Group Classes

- `.h-item-card--list` - In a list group: no surface of its own, and the first and last cards follow the group's corners
- `.h-item-card--grid` - In a grid group: a raised surface whatever the variant

#### State Classes

- `.h-item-card--pressable` - A link or a card with a click listener: hover and press overlay
- `.h-item-card__title--pressable` - The title as the press target
- `.h-item-card--disabled` - Faded, ignores the pointer

With `unstyled`, a pressable card still takes a press anywhere on it, and its action stays pressable on its own.

The classes sit in `@layer components`, so a utility you pass through `class` or `ui` wins over them.

## API Reference

### Props

<ApiTable component="ItemCard" kind="props" />

### Slots

<ApiTable component="ItemCard" kind="slots" />

## Theme

<ApiTheme component="ItemCard" />
