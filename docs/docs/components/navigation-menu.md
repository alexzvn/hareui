---
title: NavigationMenu
description: A list of links that can be displayed horizontally or vertically.
links:
  source: navigation-menu/NavigationMenu.vue
  styles: navigation-menu/theme.ts
---

## Usage

```ts
import { NavigationMenu } from '@hareui/vue'
```

<ComponentPreview name="navigation-menu/basic" align="start" minHeight="420px" />

Use the NavigationMenu component to build a header navigation with dropdown content or a sidebar menu with collapsible sections.

A horizontal menu doesn't wrap, so its labels truncate when it runs out of room. The horizontal examples on this page pass `:ui="{ linkLabel: 'max-sm:sr-only' }"` to show only the icons on small screens. The labels stay available to screen readers.

### Items

Use the `items` prop as an array of objects with the following properties. Pass an array of arrays to render groups, separated by a divider in a vertical menu.

| Field                                                                           | Type                                    | Description                                                                                              |
| ------------------------------------------------------------------------------- | --------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `label`                                                                         | `string`                                | The item text                                                                                            |
| `icon`                                                                          | `string \| Component`                   | Leading icon, see [Icons](#icons)                                                                        |
| `avatar`                                                                        | `AvatarProps`                           | Leading avatar, shown instead of the icon                                                                |
| `badge`                                                                         | `string \| number \| ChipProps`         | Trailing [Chip](/docs/components/chip)                                                                   |
| `chip`                                                                          | `boolean \| BadgeProps`                 | A [Badge](/docs/components/badge) dot anchored to the icon                                               |
| `kbds`                                                                          | `string[]`                              | Keyboard shortcut: modifier names (`'command'`, `'shift'`, ...) render as symbols                        |
| `tooltip`                                                                       | `boolean \| TooltipProps`               | A [Tooltip](/docs/components/tooltip) with the label (vertical `collapsed`, or any item when horizontal) |
| `popover`                                                                       | `boolean \| NavigationMenuPopoverProps` | A popover with the children when the vertical menu is `collapsed`                                        |
| `trailingIcon`                                                                  | `string \| Component`                   | Replaces the chevron                                                                                     |
| `type`                                                                          | `'label' \| 'trigger' \| 'link'`        | `label` is a group heading, `trigger` makes an item with `href` and `children` a collapsible button      |
| `defaultOpen` / `open`                                                          | `boolean`                               | Initially expanded (vertical)                                                                            |
| `value`                                                                         | `string`                                | The value matched by `v-model` / `default-value`                                                         |
| `active`                                                                        | `boolean`                               | Marks the current item                                                                                   |
| `disabled`                                                                      | `boolean`                               | Disables the item                                                                                        |
| `slot`                                                                          | `string`                                | Name of the slots that render this item                                                                  |
| `onSelect`                                                                      | `(e: Event) => void`                    | Called when the item is selected                                                                         |
| `actions`                                                                       | `DropdownEntry[]`                       | A ⋮ menu at the end of a vertical row, see [With item actions](#with-item-actions)                       |
| `children`                                                                      | `NavigationMenuChildItem[]`             | A submenu: an accordion (vertical) or dropdown content (horizontal)                                      |
| `href`, `to`, `as`, `target`, `rel`, `download`, `external`, `exact`, `replace` |                                         | Link props, see [Links](#links)                                                                          |
| `class`, `ui`                                                                   |                                         | Classes for the item's link, per-slot classes                                                            |

Child items accept these properties:

- `label` and `icon`
- `onSelect` and `class`
- the link properties
- `description`, shown in the horizontal dropdown content

Use `type: 'label'` to render an item as a group heading. Set `type: 'trigger'` on an item with both `href` and `children` to make it toggle its children instead of navigating.

#### Links

An item with `href` renders an `<a>`. An item without one renders a `<button>`.

When `vue-router` is installed, `to` renders a `RouterLink`, and the item becomes active when its route matches. Add `exact` to match only the exact route. Setting `active` on an item overrides the router.

Use `as` to render the link as another component. `target: '_blank'` adds an external icon and `rel="noopener noreferrer"`.

#### Icons

HareUI doesn't ship an icon set. These options take a component or a class name:

- the `icon` and `trailingIcon` item properties
- the `trailing-icon` and `external-icon` props

A class name is set on an empty `<span>`, so icon fonts and CSS icon plugins work. The examples on this page use [Iconify](https://iconify.design) components:

```ts
import { Icon } from '@iconify/vue'
import { h } from 'vue'

// Create once, outside `setup`: a new component per render would remount the icon.
// Forward every attribute: the menu passes `class`, `data-slot` and `aria-hidden`.
const home = (attrs: Record<string, unknown>) => h(Icon, { ...attrs, icon: 'gravity-ui:house' })
```

### Orientation

Use the `orientation` prop to change the orientation of the NavigationMenu. Defaults to `horizontal`. In a vertical menu, items with `children` expand in place.

<ComponentPreview name="navigation-menu/orientation" minHeight="420px" />

Group items by passing an array of arrays, and add `type: 'label'` items as group headings.

<ComponentPreview name="navigation-menu/groups" minHeight="420px" />

### Collapsed

Use the `collapsed` prop in a vertical menu to show only the icons. The menu doesn't set its own width, so size its container to match.

<ComponentPreview name="navigation-menu/collapsed" minHeight="420px" />

### Highlight

Use the `highlight` prop to display a line next to the active item. Use the `highlight-color` prop to change its color.

<ComponentPreview name="navigation-menu/highlight" minHeight="420px" />

### Color

Use the `color` prop to change the color of the active item.

<ComponentPreview name="navigation-menu/color" minHeight="260px" />

### Variant

Use the `variant` prop to change the style of the items. `pill` fills the background of hovered, open and active items. `link` only changes their text color.

<ComponentPreview name="navigation-menu/variant" minHeight="420px" />

### Trailing Icon

Use the `trailing-icon` prop to customize the icon shown on items with children. Defaults to a chevron.

<ComponentPreview name="navigation-menu/trailing-icon" align="start" minHeight="420px" />

### Arrow

Use the `arrow` prop to display an arrow on the dropdown content of a horizontal menu.

<ComponentPreview name="navigation-menu/arrow" align="start" minHeight="420px" />

### Content Orientation

Use the `content-orientation` prop to change the layout of the dropdown content in a horizontal menu. Defaults to `horizontal`. With `vertical`, the content is a single list that moves between triggers inside a shared viewport.

<ComponentPreview name="navigation-menu/content-orientation" align="start" minHeight="420px" />

### Viewport

Use the `viewport` prop with a vertical `content-orientation` to align the viewport with its trigger. Set `align` to `start`, `center` or `end`.

<ComponentPreview name="navigation-menu/viewport" align="start" minHeight="420px" />

### Unmount

Use the `unmount-on-hide` prop to keep the content in the DOM when it closes, for example to preserve form state. Defaults to `true`.

<ComponentPreview name="navigation-menu/unmount" align="start" minHeight="420px" />

## Examples

### Control active item

Use `v-model` to control which item is open, matching the item's `value`. Use `default-value` to set the initial item without binding it. Change the field used for matching with the `value-key` prop.

In a horizontal menu, or with `type="single"`, the model is a `string`. A vertical menu defaults to `type="multiple"`, and its model is a `string[]`.

Items without a `value` get one from their position:

- top-level items: `item-0`, `item-1`, …
- nested items: `item-1-0`, …
- with several groups in `items`, each value gets a `group-0-` prefix

<ComponentPreview name="navigation-menu/control-active-item" align="start" minHeight="420px" />

### With tooltip in items

Use the `tooltip` prop in a collapsed vertical menu to show each item's label in a [Tooltip](/docs/components/tooltip). Pass an object to configure every tooltip, or set `tooltip` on a single item to always show it.

<ComponentPreview name="navigation-menu/with-tooltip" minHeight="360px" />

### With popover in items

Use the `popover` prop in a collapsed vertical menu to show an item's children in a popover. It opens on hover by default. Set `mode: 'click'` to open it on click. Customize its content with the `#item-content` slot.

<ComponentPreview name="navigation-menu/with-popover" minHeight="360px" />

### With chip in items

Use the `chip` property to display a [Badge](/docs/components/badge) dot on an item's icon. Pass an object to set any of its props, such as `color`.

<ComponentPreview name="navigation-menu/with-chip" minHeight="260px" />

### With bottom tab bar

Use the `ui` prop to turn a horizontal menu into a bottom tab bar for mobile layouts.

<ComponentPreview name="navigation-menu/with-bottom-tab-bar" minHeight="160px" />

### With collapsed labels

Use the `ui` prop to show a small label under each icon in a collapsed menu.

<ComponentPreview name="navigation-menu/with-collapsed-labels" minHeight="320px" />

### With custom slot

Set `slot` on an item to give it its own slots, used instead of the generic `#item` ones:

- `#<slot>` for the whole content of its link
- `#<slot>-leading`, `#<slot>-label` and `#<slot>-trailing` for its parts
- `#<slot>-actions` for the buttons shown on hover
- `#<slot>-content` for its dropdown, or its popover in a collapsed rail

<ComponentPreview name="navigation-menu/with-custom-slot" align="start" minHeight="260px" />

### With item actions

Use the `actions` property in a vertical menu to add a ⋮ button at the end of the row. It opens a [Dropdown](/docs/components/dropdown) with these entries. Each entry takes:

- `icon`
- `variant: 'danger'` for destructive actions
- `onSelect`, called when the entry is picked

Add more buttons before it with the `#item-actions` slot, or `#<slot>-actions` for a single item. Style them with the slot's `ui.linkAction()`.

The buttons sit next to the link, not inside it, so they're separate tab stops with their own `aria-label` ("More actions for Reports"). They show on hover, keyboard focus and on the active row, always on touch screens and in the mobile sheet. The row stays highlighted while its menu is open, and the actions are hidden when the menu is `collapsed`.

<ComponentPreview name="navigation-menu/with-actions" minHeight="320px" />

### With trailing slot

Use the `#item-trailing` slot to add content inside each item's link, after the label. Each item has the `group` class, so you can use `group-hover:` utilities. For buttons and menus, prefer [item actions](#with-item-actions), which aren't nested in the link.

<ComponentPreview name="navigation-menu/with-trailing-slot" minHeight="360px" />

### With content slot

Use the `#item-content` slot to replace the dropdown content of an item.

<ComponentPreview name="navigation-menu/with-content-slot" align="start" minHeight="510px" />

### Sidebar

A vertical menu in an app sidebar, with groups, a collapsible section, a badge, a keyboard shortcut and item actions on the projects. Collapse it to switch to icons with tooltips and popovers.

<ComponentPreview name="navigation-menu/sidebar" minHeight="560px" />

## Styling Reference

| `ui` key                                                   | Description                                                            |
| ---------------------------------------------------------- | ---------------------------------------------------------------------- |
| `root`                                                     | The `<nav>`                                                            |
| `list`                                                     | Each `<ul>` (one per group)                                            |
| `label`                                                    | A group heading                                                        |
| `item`                                                     | An `<li>`                                                              |
| `link`                                                     | The item's link or button                                              |
| `linkLeadingIcon`, `linkLeadingAvatar`, `linkLeadingChip`  | Leading icon, avatar, chip                                             |
| `linkLabel`                                                | The label                                                              |
| `linkTrailing`                                             | Wrapper of the trailing content                                        |
| `linkTrailingBadge`, `linkTrailingKbd`, `linkTrailingIcon` | Trailing badge, shortcut, chevron                                      |
| `linkRow`                                                  | Wrapper of a vertical link and its actions, only on items with actions |
| `linkActions`, `linkAction`                                | The actions container and each of its buttons                          |
| `linkActionsItemIcon`                                      | The icons of the `actions` menu entries                                |
| `childList`, `childItem`, `childLink`                      | The children list (accordion content, dropdown content or popover)     |
| `separator`                                                | Divider between groups                                                 |
| `viewport`, `content`, `indicator`, `arrow`                | Horizontal dropdown parts                                              |

### Interactive States

On devices that support hover, hovered items get a `bg-default` background with the `pill` variant. With the `link` variant they get `text-foreground`. Other states:

- **Open**: `data-state="open"` on the trigger
- **Active**: `aria-current="page"` when the router matches the item
- **Focus**: a `:focus-visible` ring for keyboard focus
- **Disabled**: `aria-disabled` on the item

### CSS Classes

HareUI follows the [BEM](https://getbem.com/) methodology to keep component variants and states reusable and easy to customize. The NavigationMenu component uses these CSS classes ([View source styles](https://github.com/alexzvn/hareui/blob/main/packages/vue/src/components/navigation-menu/navigation-menu.css)):

#### Base Classes

- `.h-navigation-menu` - Base menu container

#### Element Classes

- `.h-navigation-menu__list` - Each list of items
- `.h-navigation-menu__label` - A group label
- `.h-navigation-menu__item` - A top-level item
- `.h-navigation-menu__link-row` - The row around a link and its actions (vertical)
- `.h-navigation-menu__link` - A top-level link or trigger
- `.h-navigation-menu__link-leading-icon` - The leading icon
- `.h-navigation-menu__link-leading-avatar` - The leading avatar
- `.h-navigation-menu__link-label` - The link label
- `.h-navigation-menu__link-label-external-icon` - The external link icon
- `.h-navigation-menu__link-trailing` - The trailing content
- `.h-navigation-menu__link-trailing-badge` - The trailing badge
- `.h-navigation-menu__link-trailing-kbd` - The trailing keyboard shortcut
- `.h-navigation-menu__link-trailing-icon` - The chevron, turned while the item is open
- `.h-navigation-menu__link-actions` - The row actions, shown on hover and focus
- `.h-navigation-menu__link-action` - The row actions button
- `.h-navigation-menu__link-actions-menu` - The row actions dropdown
- `.h-navigation-menu__link-actions-item-icon` - An icon in the row actions dropdown
- `.h-navigation-menu__child-list` - The list of an item's children
- `.h-navigation-menu__child-label` - A label in the list of children
- `.h-navigation-menu__child-link` - A child link
- `.h-navigation-menu__child-link-wrapper` - The text of a child link
- `.h-navigation-menu__child-link-icon` - The icon of a child link
- `.h-navigation-menu__child-link-label` - The label of a child link
- `.h-navigation-menu__child-link-label-external-icon` - The external link icon of a child link
- `.h-navigation-menu__child-link-description` - The description of a child link
- `.h-navigation-menu__separator` - The divider between groups
- `.h-navigation-menu__viewport-wrapper` - The wrapper under a horizontal menu
- `.h-navigation-menu__viewport` - The panel that holds the open content
- `.h-navigation-menu__content` - The content of an item
- `.h-navigation-menu__indicator` - The arrow's track under the open trigger
- `.h-navigation-menu__arrow` - The arrow

#### Orientation Classes

- `.h-navigation-menu--horizontal` - A horizontal menu
- `.h-navigation-menu--vertical` - A vertical menu
- `.h-navigation-menu--content-vertical` - Content in a single narrow column

#### Variant Classes

- `.h-navigation-menu--link` - Links without a background
- `.h-navigation-menu--accent` - Accent active item
- `.h-navigation-menu--success` - Success active item
- `.h-navigation-menu--warning` - Warning active item
- `.h-navigation-menu--danger` - Danger active item

The `pill` variant and the default color add no class.

#### Modifier Classes

- `.h-navigation-menu--highlight` - Draws a line next to the active item
- `.h-navigation-menu--highlight-accent` - Accent highlight line
- `.h-navigation-menu--highlight-success` - Success highlight line
- `.h-navigation-menu--highlight-warning` - Warning highlight line
- `.h-navigation-menu--highlight-danger` - Danger highlight line
- `.h-navigation-menu--collapsed` - The collapsed icon rail
- `.h-navigation-menu__content--collapsed` - The popover of a collapsed item
- `.h-navigation-menu__child-list--collapsed` - The list in that popover
- `.h-navigation-menu__child-link--collapsed` - A link in that popover
- `.h-navigation-menu__child-link-icon--collapsed` - A link icon in that popover

#### State Classes

- `.h-navigation-menu__link--active` - The active link
- `.h-navigation-menu__link-leading-icon--active` - The icon of the active link
- `.h-navigation-menu__child-link--active` - The active child link
- `.h-navigation-menu__child-link-icon--active` - The icon of the active child link
- `.h-navigation-menu__link--disabled` - A disabled link
- `.h-navigation-menu__link-actions-item-icon--danger` - The icon of a danger action

The popover of a collapsed item renders outside the menu, so its parts carry `--collapsed` classes of their own. With `unstyled`, the viewport, the indicator and the open content keep their positions.

The classes sit in `@layer components`, so a utility you pass through `class` or `ui` wins over them.

## API Reference

### Props

<ApiTable component="NavigationMenu" kind="props" />

### Slots

<ApiTable component="NavigationMenu" kind="slots" />

### Emits

<ApiTable component="NavigationMenu" kind="emits" />

## Theme

<ApiTheme component="NavigationMenu" />
