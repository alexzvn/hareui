---
title: Metric
description: A card that shows one key figure with its trend, progress, sparkline and actions
links:
  source: metric/Metric.vue
  styles: metric/theme.ts
---

## Usage

```ts
import { Metric } from '@hareui/vue'
```

<ComponentPreview name="metric/basic" />

## Anatomy

```vue
<Metric title="Revenue" :value="4200" :format="{ format: 'currency', currency: 'USD' }">
  <template #icon />
  <template #title />
  <template #actions />
  <template #value="{ formatted, value }" />
  <template #trend />
  <template #chart />
  <template #footer />
</Metric>
```

`Metric` is a `Card`, so it takes `as` and `variant`. Inside a `dl`, the title renders as a `dt` and the value as a `dd`.

## Examples

### Icon and Status

`icon` sits in a small box before the title. `status` tints the box green (`success`), amber (`warning`) or red
(`danger`).

<ComponentPreview name="metric/icon-status" />

### Trend

`trend` adds a [TrendChip](./trend-chip) next to the value. It takes the chip's props, with the chip text in `label`.

`format` sets how the value is written. It takes [NumberValue](./number-value) props, for example
`{ format: 'currency', currency: 'USD' }`.

<ComponentPreview name="metric/trend" />

### Progress

`progress` adds a thin bar under the value. It is green by default. Set `progress.status` to change the colour.

<ComponentPreview name="metric/progress" />

### Sparkline

Put an `AreaChart` from `@hareui/vue/charts` in the `chart` slot. The chart area is 80px high and runs to the card
edges. Its left and right ends fade out. Set `--metric-chart-fade` on the card to change the fade width (10% by
default).

<ComponentPreview name="metric/sparkline" />

### Inline Chart

Set `chart-placement="inline"` to put the chart beside the value instead. The value and the trend stack in the first
column and the chart fills the second, 70px high.

<ComponentPreview name="metric/chart-inline" />

### Actions

`actions` adds a three-dot button in the top corner. It opens a [Dropdown](./dropdown) with those entries, and the
`action` event receives the chosen one. To show your own content there, use the `actions` slot.

<ComponentPreview name="metric/actions" />

### Footer

The `footer` slot renders under a full-width separator.

<ComponentPreview name="metric/footer" />

### Slots

The `value` slot receives `{ formatted, value }`. The `title` and `trend` slots replace their defaults.

<ComponentPreview name="metric/slots" />

## Accessibility

- The title and value form a description list (`dl` / `dt` / `dd`), so screen readers announce them as a pair.
- The icon is decorative and `aria-hidden`.
- The progress bar is a `progressbar` labelled by the title.
- The actions button is labelled "More actions" (translated through the `App` locale).
- Give a sparkline an `aria-label` describing what it plots.

## Styling Reference

| `ui` key      | `data-slot`        | Description                                       |
| ------------- | ------------------ | ------------------------------------------------- |
| `base`        | `metric`           | Root card                                         |
| `list`        | `metric-list`      | `dl` of header and content (`display: contents`)  |
| `header`      | `metric-header`    | The `dt`: row with the icon and title             |
| `icon`        | `metric-icon`      | 32px icon box, with `data-status`                 |
| `title`       | `metric-title`     | Title text                                        |
| `actions`     | `metric-actions`   | Top-right actions container                       |
| `actionsIcon` | —                  | Three-dot icon of the default button              |
| `content`     | `metric-content`   | The `dd`: grid with the value, trend and progress |
| `value`       | `metric-value`     | The value, 24px semibold                          |
| `trend`       | `metric-trend`     | The default trend chip                            |
| `progress`    | `metric-progress`  | Full-width progress row                           |
| `chart`       | `metric-chart`     | Chart area: 80px at the bottom, 70px inline       |
| `separator`   | `metric-separator` | Edge-to-edge line before the footer               |
| `footer`      | `metric-footer`    | Footer row                                        |

### CSS Classes

HareUI follows the [BEM](https://getbem.com/) methodology to keep component variants and states reusable and easy to customize. The Metric component uses these CSS classes ([View source styles](https://github.com/alexzvn/hareui/blob/main/packages/vue/src/components/metric/metric.css)):

#### Base & Element Classes

- `.h-metric` - Root card, 16px radius
- `.h-metric__list` - The `dl` of header and content, laid out as `display: contents`
- `.h-metric__header` - Row with the icon and title
- `.h-metric__icon` - 32px icon box
- `.h-metric__title` - Title text, truncated
- `.h-metric__actions` - Top-right actions container
- `.h-metric__actions-icon` - Three-dot icon of the default button
- `.h-metric__content` - Grid with the value, trend and progress
- `.h-metric__value` - The value, 24px semibold
- `.h-metric__progress` - Full-width progress row
- `.h-metric__chart` - Chart area, with faded edges
- `.h-metric__separator` - Edge-to-edge line before the footer
- `.h-metric__footer` - Footer row

#### Chart Placement Classes

- `.h-metric__chart--bottom` - 80px chart bleeding to the card edges
- `.h-metric__content--inline` - Two equal columns, aligned to the bottom
- `.h-metric__value--inline` - Value in the first column
- `.h-metric__trend--inline` - Trend chip in the first column, under the value
- `.h-metric__chart--inline` - 70px chart in the second column

#### Status Classes

- `.h-metric__icon--success` - Success-tinted icon box
- `.h-metric__icon--warning` - Warning-tinted icon box
- `.h-metric__icon--danger` - Danger-tinted icon box

The root is a Card, so it also carries the `.h-card` classes.

The classes sit in `@layer components`, so a utility you pass through `class` or `ui` wins over them.

## API Reference

### Props

<ApiTable component="Metric" kind="props" />

### Emits

<ApiTable component="Metric" kind="emits" />

### Slots

<ApiTable component="Metric" kind="slots" />

## Theme

<ApiTheme component="Metric" />

## Related Components

<RelatedComponents :components="['metric-group', 'trend-chip', 'number-value', 'card']" />
