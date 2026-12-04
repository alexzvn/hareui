---
title: BarChart
description: Compare amounts across categories, side by side or stacked, upright or sideways.
links:
  source: bar-chart/BarChart.vue
  styles: bar-chart/theme.ts
---

## Usage

```vue
<BarChart :data="data" index="month" />
```

Charts ship from the `@hareui/vue/charts` entry, not the package root. Charts need two peer dependencies:

::: code-group

```bash [npm]
npm i d3-scale d3-shape
```

```bash [pnpm]
pnpm add d3-scale d3-shape
```

```bash [yarn]
yarn add d3-scale d3-shape
```

```bash [bun]
bun add d3-scale d3-shape
```

:::

`index` names the field that holds each row's category. Every other numeric field becomes a bar series, with a grid, both axes and a tooltip. `BarChart` fills its parent's width.

<ComponentPreview name="bar-chart/basic" />

## Series

Pass `series` to choose the fields, their names and their order. Use a map of key to config, or an array of keys and `{ key, ...config }` objects.

Colors follow the chart palette by position: `--chart-3`, then `--chart-1`, `--chart-4`, `--chart-2` and `--chart-5`. Set `colors` for a different palette, or `color` on one series.

```vue
<BarChart
  :data="data"
  index="month"
  :series="{ desktop: { name: 'Desktop' }, mobile: { name: 'Mobile', color: 'var(--chart-2)' } }"
/>
```

Each series takes these keys:

- `name`, `color` and `hide`
- `tooltip`, `valueFormatter` and `yAxis`
- `radius`, `barSize` and `fillOpacity`
- `stack`

Series without a stack sit side by side in each category. Size the bars with `bar` on the root: `{ size, maxSize, gap, categoryGap }`. Unset keys keep their defaults. `radius` rounds the outer end of each bar, 4 by default.

## Layout

`layout="vertical"` lays the bars out horizontally: the y axis lists the categories and the x axis shows the values. The grid switches to vertical lines.

```vue
<BarChart :data="data" index="command" layout="vertical" />
```

## Axes and Formatting

`x-axis` and `grid` take `false` to hide the part. They also take an object of `ChartXAxis` or `ChartGrid` props. `y-axis` takes `{ left, right }`. Each side is `false` or an object of `ChartYAxis` props. The y axis fits its widest label.

A series with `yAxis: 'right'` draws against a second y axis on the right. Set that axis's props with `y-axis.right`.

- `value-formatter` formats values in the tooltip and on the value axis. It receives the series key (`''` on the axis).
- `index-formatter` formats the categories on the category axis and in the tooltip header.
- A series' `valueFormatter` formats that series in the tooltip only.

```vue
<BarChart :data="data" index="month" :value-formatter="(value) => `${value} mm`" />
```

## Stacking

`stacked` piles every bar on one stack, and only the end of the stack is rounded. Give a series `stack: 'name'` to put it on its own stack, or `stack: false` to keep it beside the stack.

## Tooltip

Set `tooltip` to `false` to hide it. Or pass `ChartTooltip` props, such as `indicator`, `cursor` or `valueFormatter`. Use the `#tooltip-footer` slot to add rows under the default ones, or `#tooltip` to replace the panel.

## Legend

Set `legend` to draw a [ChartLegend](./chart-legend) beside the plot. `true` puts it at the bottom. Pass `'top'`, `'left'` or `'right'` for another side. An object sets `ChartLegend` props, such as `indicator`, plus a `position`.

Use `#legend-item` to redraw each row, or `#legend` to replace the list. Clicking an item hides or shows its series. Bind `v-model:hidden` to read or set the hidden keys.

To place the legend elsewhere, such as a card header, render `<ChartLegend :series="series" />`. Give it the same `series` and `colors` as the chart.

## Examples

### Against An Average

Two series compare this year with a long-term average. Bars without a stack sit side by side, and `value-formatter` adds the unit on the y axis and in the tooltip.

<ComponentPreview name="bar-chart/against-an-average" />

### Tooltip Total

`#tooltip-footer` adds a total row across all channels under the default rows.

<ComponentPreview name="bar-chart/tooltip-total" />

### Side By Side

Each key in `series` adds a bar to every category. `bar.size` keeps the bars thin when there are few categories.

<ComponentPreview name="bar-chart/side-by-side" />

### Horizontal

`layout="vertical"` lays the bars out horizontally, with the categories on the y axis. A `radius` larger than half the bar height gives fully rounded ends.

<ComponentPreview name="bar-chart/horizontal" />

### Stacked Rows

Combine `layout="vertical"` with `stacked`. Only the outer end of each stack is rounded. `legend` draws the legend under the plot.

<ComponentPreview name="bar-chart/stacked-rows" />

### Metric With Bars

A bar chart without a y axis (`:y-axis="{ left: false }"`) works as a compact trend under a metric.

<ComponentPreview name="bar-chart/metric-with-bars" />

### Stacked

`stacked` piles the series on one stack, and the y axis grows to fit the total.

<ComponentPreview name="bar-chart/stacked" />

## Customization

### Tailwind CSS

Use `class` for the container and `ui` for the drawn parts. Series colors come from `colors` or each series' `color`. Both accept any CSS color or the `--chart-1` to `--chart-5` tokens.

```vue
<BarChart :data="data" :ui="{ tick: 'fill-foreground', grid: 'stroke-accent/20' }">
  ...
</BarChart>
```

### Global Configuration

Override the `barChart` theme app-wide with `createHareUI`:

```ts
app.use(
  createHareUI({
    ui: {
      barChart: {
        slots: {
          tick: 'text-xs',
        },
      },
    },
  }),
)
```

## Composition

Without `index` or `series`, the chart draws only the parts you put in its default slot. Use parts when you need what the props don't cover, such as a color per bar with `ChartCell`, labels on bars or reference shapes.

```vue
<template>
  <BarChart>
    <ChartGrid />
    <ChartXAxis />
    <ChartYAxis />
    <ChartBar />
    <ChartTooltip />
  </BarChart>
</template>
```

Parts always draw in the same order: grid, series, axes, then cursor. Template order doesn't matter.

With `index` or `series` set, parts in the default slot draw next to the generated ones. Turn a generated part off before adding your own, for example with `:x-axis="false"`.

Hand-placed parts still read the root's `index` and `series`. So `<ChartXAxis />` picks up the categories, and `<ChartBar data-key="sales" />` picks up its name and color. The [AreaChart page](./area-chart#composition) has a full example built from parts.

`ChartBar` takes `ChartCell` children to color single bars, for example to highlight the current month:

```vue
<BarChart :data="data" index="month">
  <ChartBar data-key="sales" fill="var(--chart-1)">
    <ChartCell v-for="(row, index) in data" :key="row.month" :fill="index === data.length - 1 ? 'var(--accent)' : undefined" />
  </ChartBar>
</BarChart>
```

| `ui` key   | `data-slot`                    | Element  | Description                                            |
| ---------- | ------------------------------ | -------- | ------------------------------------------------------ |
| `base`     | `bar-chart`                    | `<div>`  | Responsive container                                   |
| `surface`  | `chart-surface`                | `<svg>`  | Drawing surface, layered grid → series → axes → cursor |
| `overlay`  | `chart-overlay`                | `<div>`  | Layer over the svg that holds the tooltip              |
| `grid`     | `chart-grid`                   | `<g>`    | Grid lines (`chart-grid-line`)                         |
| `axis`     | `chart-x-axis`, `chart-y-axis` | `<g>`    | One group per axis                                     |
| `axisLine` | `chart-axis-line`              | `<line>` | Axis line, hidden by default                           |
| `tickLine` | `chart-tick-line`              | `<line>` | Tick marks, hidden by default                          |
| `tick`     | `chart-tick`                   | `<text>` | Axis labels                                            |
| `series`   | `chart-bar`                    | `<g>`    | One group per series                                   |
| —          | `chart-bar-rectangle`          | `<path>` | One shape per bar, with `data-index`                   |
| `cursor`   | `chart-cursor`                 | `<path>` | Hover cursor                                           |
| `tooltip`  | `chart-tooltip-wrapper`        | `<div>`  | Floating wrapper around the tooltip panel              |
| `label`    | `chart-label`                  | `<text>` | `ChartLabel` text                                      |
| `legend`   | `chart-legend`                 | `<ul>`   | Legend drawn from the `legend` prop                    |

## Styling Reference

### Slots

- `base` → `[data-slot="bar-chart"]` – block container. The chart fills its width unless you set `width`
- `surface` → `[data-slot="chart-surface"]` – the `<svg>`
- `overlay` → `[data-slot="chart-overlay"]` – layer over the svg that positions the tooltip
- `grid` → `[data-slot="chart-grid"]` – lines behind the plot, `stroke-muted` at 0.15 stroke opacity
- `axis` → `[data-slot="chart-x-axis"]` – one group per axis (`chart-y-axis` for y)
- `axisLine` → `[data-slot="chart-axis-line"]` – axis line, hidden
- `tickLine` → `[data-slot="chart-tick-line"]` – tick marks, hidden
- `tick` → `[data-slot="chart-tick"]` – axis label text, `fill-muted text-[10px]`
- `series` → `[data-slot="chart-bar"]` – group around each series, empty by default
- `cursor` → `[data-slot="chart-cursor"]` – hover guide: a `fill-current` band at `opacity-5` across the hovered category
- `label` → `[data-slot="chart-label"]` – `ChartLabel` text, `fill-muted text-[10px]`
- `tooltip` → `[data-slot="chart-tooltip-wrapper"]` – floating wrapper around the tooltip panel
- `legend` → `[data-slot="chart-legend"]` – legend drawn from the `legend` prop. With it, `base` becomes a flex row or column

### CSS Classes

HareUI follows the [BEM](https://getbem.com/) methodology to keep component variants and states reusable and easy to customize. The BarChart component uses these CSS classes ([View source styles](https://github.com/alexzvn/hareui/blob/main/packages/vue/src/components/chart/chart.css)):

All chart roots share the `.h-chart` block.

#### Base Classes

- `.h-chart` - Responsive container

#### Element Classes

- `.h-chart__surface` - The `<svg>` drawing surface
- `.h-chart__grid` - Grid lines
- `.h-chart__axis-line` - Axis line, hidden
- `.h-chart__tick-line` - Tick marks, hidden
- `.h-chart__tick` - Axis label text
- `.h-chart__cursor` - Hover cursor (`data-kind="line"` or `"band"`)
- `.h-chart__active-dot` - Marker at the hovered point
- `.h-chart__label` - `ChartLabel` text
- `.h-chart__tooltip` - Floating wrapper around the tooltip panel

The classes sit in `@layer components`, so a utility you pass through `class` or `ui` wins over them.

## API Reference

### BarChart

<ApiTable component="BarChart" kind="props" />

<ApiTable component="BarChart" kind="slots" />

### ChartBar

<ApiTable component="ChartBar" kind="props" />

<ApiTable component="ChartBar" kind="slots" />

### ChartCell

<ApiTable component="ChartCell" kind="props" />

### ChartLabel

<ApiTable component="ChartLabel" kind="props" />

<ApiTable component="ChartLabel" kind="slots" />

### ChartXAxis

<ApiTable component="ChartXAxis" kind="props" />

<ApiTable component="ChartXAxis" kind="slots" />

### ChartYAxis

<ApiTable component="ChartYAxis" kind="props" />

<ApiTable component="ChartYAxis" kind="slots" />

### ChartGrid

<ApiTable component="ChartGrid" kind="props" />

### ChartTooltip

<ApiTable component="ChartTooltip" kind="props" />

<ApiTable component="ChartTooltip" kind="slots" />

## Theme

<ApiTheme component="BarChart" />

## Accessibility

- With a `ChartTooltip`, the chart joins the tab order with `role="application"`. Name it with `aria-label` on the chart. <kbd>←</kbd>/<kbd>→</kbd> (or <kbd>↑</kbd>/<kbd>↓</kbd>) move between bars, <kbd>Home</kbd>/<kbd>End</kbd> jump to the first and last, and <kbd>Escape</kbd> hides the tooltip.
- The tooltip panel is a polite live region (`role="status"`), so screen readers announce each value as it changes.
- The drawn shapes are hidden from screen readers. Put the key numbers in text next to the chart, as the examples do.
- Animations are skipped when the user prefers reduced motion.
- Don't rely on color alone. Pair each series with a legend label (`legend` or `ChartLegend`).

## Related Components

<RelatedComponents :components="['line-chart', 'composed-chart', 'area-chart', 'chart-tooltip', 'chart-legend']" />
