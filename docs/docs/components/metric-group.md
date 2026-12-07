---
title: MetricGroup
description: Lays Metric cards out on one shared surface, divided by thin lines
links:
  source: metric-group/MetricGroup.vue
  styles: metric-group/theme.ts
---

## Usage

```ts
import { Metric, MetricGroup } from '@hareui/vue'
```

<ComponentPreview name="metric-group/horizontal" />

## Anatomy

```vue
<MetricGroup>
  <Metric />
  <Metric />
</MetricGroup>
```

Inside a group, each `Metric` drops its own radius and shadow and shares the group surface. The dividers come from the
group theme, so there are no separator elements to place.

## Examples

### Row

The default. Metrics share the width equally in one row. Thin dividers sit between them, inset from the top and bottom.

<ComponentPreview name="metric-group/horizontal" />

### Stacked

`stacked` turns the row into a column with full-width dividers.

<ComponentPreview name="metric-group/stacked-always" />

### Stacked below a breakpoint

Pass a breakpoint to stack only below it, so long values don't get cut off on phones. It takes `sm`, `md`, `lg` or `xl`.
This group is a column under 768px. Resize the preview to see it switch.

<ComponentPreview name="metric-group/stacked-below-md" />

### Inside a Widget

Inside a `Widget`, pass `class="bg-transparent shadow-none"` so the metrics sit on the widget's content surface.

<ComponentPreview name="metric-group/in-widget" />

## Accessibility

The group is a plain container. Each `Metric` keeps its own `dl` semantics. `stacked` is exposed as `data-stacked`.

## Styling Reference

| `ui` key | `data-slot`    | Description                                 |
| -------- | -------------- | ------------------------------------------- |
| `base`   | `metric-group` | Root, with `data-stacked`, and the dividers |

### CSS Classes

HareUI follows the [BEM](https://getbem.com/) methodology to keep component variants and states reusable and easy to customize. The MetricGroup component uses these CSS classes ([View source styles](https://github.com/alexzvn/hareui/blob/main/packages/vue/src/components/metric-group/metric-group.css)):

#### Base Classes

- `.h-metric-group` - Rounded surface holding a row of equal-width metrics, with inset dividers between them

#### Stacked Classes

- `.h-metric-group--stacked` - A column with full-width dividers
- `.h-metric-group--stacked-sm` - A column below 640px
- `.h-metric-group--stacked-md` - A column below 768px
- `.h-metric-group--stacked-lg` - A column below 1024px
- `.h-metric-group--stacked-xl` - A column below 1280px

The default row adds no class. The group restyles each Metric inside it: no radius and no shadow of its own.

The classes sit in `@layer components`, so a utility you pass through `class` or `ui` wins over them.

## API Reference

### Props

<ApiTable component="MetricGroup" kind="props" />

### Slots

<ApiTable component="MetricGroup" kind="slots" />

## Theme

<ApiTheme component="MetricGroup" />

## Related Components

<RelatedComponents :components="['metric', 'widget']" />
