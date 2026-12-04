---
title: Timeline
description: An ordered list of events, each with a marker on a rail, for activity feeds, histories and milestones.
links:
  source: timeline/Timeline.vue
  styles: timeline/theme.ts
---

## Usage

Pass the events in the `items` prop. Each item can have:

- a `date`, a `title` and a `description`
- an `icon` (an icon class or a component) or an `avatar` for its marker

```ts
import { Timeline } from '@hareui/vue'
```

<ComponentPreview name="timeline/basic" />

## Anatomy

```vue
<Timeline :items="items">
  <template #indicator="{ item, index, state }" />   <!-- optional: the marker content -->
  <template #wrapper="{ item, index, state }" />     <!-- optional: replaces the text -->
  <template #date="{ item, index, state }" />        <!-- optional -->
  <template #title="{ item, index, state }" />       <!-- optional -->
  <template #description="{ item, index, state }" /> <!-- optional -->
</Timeline>
```

The timeline renders an `ol` with one `li` per event. Connectors between events are decorative. So are markers that only show an icon or an avatar.

A timeline records what already happened. For steps people move through themselves, reach for the [Stepper](./stepper).

### Size

Use the `size` prop to change the marker (22, 28 or 36px) and the text size. Defaults to `md`.

<ComponentPreview name="timeline/size" />

### Density

Use the `density` prop to set the space between events: `compact` (12px) or `comfortable` (16px, the default).

<ComponentPreview name="timeline/density" />

### Status

Use the `status` field of an item to set the tone of its marker. A `current` event gets `aria-current="true"`. The tones are:

- `default`, `current` and `muted`
- `success`, `warning` and `danger`

<ComponentPreview name="timeline/status" />

### Active event

Use `v-model` to mark how far along the timeline you are. The value is matched against each item's `value`, or the key set with `value-key`. A number that no item has is an event index.

The active event gets `aria-current="true"`. The events before it are completed, and the connectors between completed events are filled. Use `default-value` when you don't need to control it.

<ComponentPreview name="timeline/model" />

### Color

Use the `color` prop to change the tone of the active and completed markers and of the filled connectors. Defaults to `accent`. An item's own `status` takes precedence.

<ComponentPreview name="timeline/color" />

### Reverse

Use the `reverse` prop when the newest event comes first: the events after the active one are the completed ones, and an index in `v-model` counts from the end.

<ComponentPreview name="timeline/reverse" />

### Orientation

Use the `orientation` prop to run the events across instead of down. Defaults to `vertical`.

<ComponentPreview name="timeline/orientation" />

### Axis

Use `axis="center"` to put the rail in the middle of a vertical timeline. The content takes one side and the date the other, so the `#date` slot can hold richer details.

<ComponentPreview name="timeline/axis" />

### Placement

Use the `placement` prop to choose which side the content takes on a centred axis. It defaults to `end`. Set `start` for the other side, or `alternate` to switch sides every event. An item's `side` field overrides it.

<ComponentPreview name="timeline/placement" />

### Avatar

Use the `avatar` field of an item to show an [Avatar](./avatar) in the marker instead of an icon.

<ComponentPreview name="timeline/avatar" />

## Examples

### Custom marker

Use the `#indicator` slot to replace the content of every marker. The `state` slot prop is active or completed. It is `undefined` for upcoming events and when nothing is active.

<ComponentPreview name="timeline/indicator-slot" />

### Per-item slots

Set the `slot` field of an item to give it its own slots:

- `#<slot>-date`, `#<slot>-title` and `#<slot>-description` for its text
- `#<slot>-indicator` for its marker
- `#<slot>-wrapper` for everything next to the marker

Extra item fields are available in the slot props.

<ComponentPreview name="timeline/item-slot" />

### Trailing dates

Use the `ui` prop to rearrange the content, here with the date on the right of each event.

<ComponentPreview name="timeline/trailing-date" />

### Inside a card

A compact timeline fits in a [Card](./card). The `#description` slot adds a byline under every event.

<ComponentPreview name="timeline/in-card" />

### Select an event

The `select` event fires when an event is clicked, with the click and the item.

<ComponentPreview name="timeline/select" />

## Styling Reference

### CSS Classes

HareUI follows the [BEM](https://getbem.com/) methodology to keep component variants and states reusable and easy to customize. The Timeline component uses these CSS classes ([View source styles](https://github.com/alexzvn/hareui/blob/main/packages/vue/src/components/timeline/timeline.css)):

#### Base Classes

- `.h-timeline` - Base list of events

#### Element Classes

- `.h-timeline__item` - An event
- `.h-timeline__container` - The marker and its connector
- `.h-timeline__indicator` - The round marker
- `.h-timeline__avatar` - The avatar that fills a marker
- `.h-timeline__separator` - The connector to the next event
- `.h-timeline__wrapper` - The text of an event
- `.h-timeline__date` - The date
- `.h-timeline__title` - The title
- `.h-timeline__description` - The description

#### Orientation Classes

- `.h-timeline--vertical` - Events stacked in a column
- `.h-timeline--horizontal` - Events side by side
- `.h-timeline--center` - The rail in the middle, with the content on one side and the date on the other
- `.h-timeline__wrapper--start` - The content before the rail
- `.h-timeline__date--start` - The date after the rail

#### Size Classes

- `.h-timeline--sm` - 22px markers
- `.h-timeline--lg` - 36px markers
- `.h-timeline--compact` - Less space between events

The default `md` size and `comfortable` density add no class.

#### Variant Classes

- `.h-timeline--success` - Success connectors
- `.h-timeline--warning` - Warning connectors
- `.h-timeline--danger` - Danger connectors

The default `accent` color adds no class.

#### State Classes

- `.h-timeline__indicator--current` - The current event
- `.h-timeline__indicator--success` - A success event
- `.h-timeline__indicator--warning` - A warning event
- `.h-timeline__indicator--danger` - A danger event
- `.h-timeline__indicator--muted` - A muted event
- `.h-timeline__indicator--avatar` - A marker that holds an avatar
- `.h-timeline__separator--filled` - A connector in the timeline's color, up to the active event

The default status adds no class.

The classes sit in `@layer components`, so a utility you pass through `class` or `ui` wins over them.

## API

### Props

<ApiTable component="Timeline" kind="props" />

### Slots

<ApiTable component="Timeline" kind="slots" />

### Emits

<ApiTable component="Timeline" kind="emits" />

## Theme

<ApiTheme component="Timeline" />
