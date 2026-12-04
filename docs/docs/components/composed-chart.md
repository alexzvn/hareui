---
title: ComposedChart
description: Mix bars, lines and areas on shared axes to compare related metrics in one chart.
links:
  source: composed-chart/ComposedChart.vue
  styles: composed-chart/theme.ts
---

## Usage

```vue
<ComposedChart
  :data="data"
  index="day"
  :series="{ covers: { type: 'bar' }, avgCheck: { type: 'line', yAxis: 'right' } }"
/>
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

`index` names the field that holds each row's category. Each series picks its shape with `type`. Use `'bar'`, `'line'` (the default) or `'area'`. `ComposedChart` fills its parent's width and draws a grid, the axes and a tooltip.

<ComponentPreview name="composed-chart/basic" />

## Series

Pass `series` as a map of key to config, or an array of keys and `{ key, ...config }` objects. Colors follow the chart palette by position. Series one to five use the `--chart-*` colors 3, 1, 4, 2 and 5. Set `colors` for a different palette, or `color` on one series. Without `series`, every numeric field becomes a line.

Each series takes these options:

| Series          | Options                                                                       |
| --------------- | ----------------------------------------------------------------------------- |
| All             | `type`, `name`, `color`, `hide`, `tooltip`, `valueFormatter`, `yAxis`         |
| Lines and areas | `curve`, `strokeWidth`, `strokeDasharray`, `dot`, `activeDot`, `connectNulls` |
| Areas           | `fill`, `fillOpacity`                                                         |
| Bars            | `radius`, `barSize`                                                           |

`curve`, `stroke-width` and `radius` on the root apply to every series of a matching type. Series draw in a fixed order: areas, then bars, then lines.

## Two y axes

Give a series `yAxis: 'right'` to draw it against a second y axis on the right. Set the axes' props with `y-axis`. Its `right` key sets that axis and `left` the left one:

```vue
<ComposedChart
  :data="data"
  index="day"
  :series="{ covers: { type: 'bar' }, avgCheck: { type: 'line', yAxis: 'right' } }"
  :y-axis="{ right: { tick: { formatter: (value) => `€${value}` } } }"
/>
```

## Axes and Formatting

`x-axis` and `grid` take `false` to hide the part, or an object of their component's props. `y-axis` takes `{ left, right }`. Each key is `false` or an object of `ChartYAxis` props. Each y axis fits its widest label.

- `value-formatter` formats values in the tooltip and on the y axes. It receives the series key (`''` on the axes).
- `index-formatter` formats the categories on the x axis and in the tooltip header.
- A series' `valueFormatter` formats that series in the tooltip only, which suits series with different units.

## Stacking

`stacked` stacks the bars and areas. Lines never stack. Give a series `stack: 'name'` to put it on its own stack, or `stack: false` to keep it out.

## Tooltip

`tooltip` takes `false`, or an object of `ChartTooltip` props such as `indicator` or `cursor`. Its label and value formatters work here too. Use the `#tooltip-footer` slot to add rows under the default ones, or `#tooltip` to replace the panel.

## Legend

Set `legend` to draw a [ChartLegend](./chart-legend) beside the plot. `true` puts it at the bottom. Pass `'top'`, `'left'` or `'right'` for another side. An object sets `ChartLegend` props, such as `indicator`, plus a `position`. Use `#legend-item` to redraw each row, or `#legend` to replace the list.

Clicking an item hides or shows its series. Bind `v-model:hidden` to read or set the hidden keys. To place the legend elsewhere, such as a card header, render `<ChartLegend :series="series" />` with the same `series` and `colors`.

## Examples

### Stacked Bars And A Rate

`stacked` piles the bars. A percentage line with `yAxis: 'right'` draws on a right y axis with a fixed `domain` of `[0, 100]`.

<ComponentPreview name="composed-chart/stacked-bars-and-a-rate" />

### Area And Average

An area for this year and a dashed line for the long-term average. The area fades from its color by default. `fillOpacity` sets the top and bottom opacity of the gradient.

<ComponentPreview name="composed-chart/area-and-average" />

### Two Scales

Bars on the left y axis and an area on the right. The area draws its own line along the top, so one series covers both.

<ComponentPreview name="composed-chart/two-scales" />

### Area, Bars And Line

An area, bars and a line with dots in one chart. The occupancy line's `valueFormatter` adds a percent sign in the tooltip, and `y-axis.right` formats its axis.

<ComponentPreview name="composed-chart/area-bars-and-line" />

## Customization

### Tailwind CSS

Use `class` for the container and `ui` for the drawn parts. Series colors come from `colors` or each series' `color`. Both accept any CSS color or the `--chart-1` to `--chart-5` tokens.

```vue
<ComposedChart :data="data" :ui="{ tick: 'fill-foreground', grid: 'stroke-accent/20' }">
  ...
</ComposedChart>
```

### Global Configuration

Override the `composedChart` theme app-wide with `createHareUI`:

```ts
app.use(
  createHareUI({
    ui: {
      composedChart: {
        slots: {
          tick: 'text-xs',
        },
      },
    },
  }),
)
```

## Composition

Without `index` or `series`, the chart draws only the parts you put in its default slot. Use parts when you need what the props don't cover, such as custom y-axis ids, labels on points or reference shapes.

```vue
<template>
  <ComposedChart>
    <ChartGrid />
    <ChartXAxis />
    <ChartYAxis />
    <ChartBar />
    <ChartLine />
    <ChartArea />
    <ChartTooltip />
  </ComposedChart>
</template>
```

Parts always draw in the same order (grid, series, axes, cursor), so template order doesn't matter. Give each `ChartYAxis` a `y-axis-id`, and put the second one on the right with `orientation="right"`. Series pick their axis with the same `y-axis-id`. With `index` or `series` set, parts in the default slot draw next to the generated ones. Turn a generated part off before adding your own, for example with `:x-axis="false"`. The [AreaChart page](./area-chart#composition) has a full example built from parts.

| `ui` key    | `data-slot`                                               | Element    | Description                                            |
| ----------- | --------------------------------------------------------- | ---------- | ------------------------------------------------------ |
| `base`      | `composed-chart`                                          | `<div>`    | Responsive container                                   |
| `surface`   | `chart-surface`                                           | `<svg>`    | Drawing surface, layered grid → series → axes → cursor |
| `overlay`   | `chart-overlay`                                           | `<div>`    | Layer over the svg that holds the tooltip              |
| `grid`      | `chart-grid`                                              | `<g>`      | Grid lines (`chart-grid-line`)                         |
| `axis`      | `chart-x-axis`, `chart-y-axis`                            | `<g>`      | One group per axis                                     |
| `axisLine`  | `chart-axis-line`                                         | `<line>`   | Axis line, hidden by default                           |
| `tickLine`  | `chart-tick-line`                                         | `<line>`   | Tick marks, hidden by default                          |
| `tick`      | `chart-tick`                                              | `<text>`   | Axis labels                                            |
| `series`    | `chart-bar`, `chart-line`, `chart-area`                   | `<g>`      | One group per series                                   |
| —           | `chart-bar-rectangle`                                     | `<path>`   | One shape per bar, with `data-index`                   |
| —           | `chart-line-curve`, `chart-area-curve`, `chart-area-fill` | `<path>`   | Line and area paths                                    |
| —           | `chart-dots`                                              | `<g>`      | Group of point markers per series                      |
| `dot`       | `chart-dot`                                               | `<circle>` | Point markers                                          |
| `activeDot` | `chart-active-dot`                                        | `<circle>` | Marker at the hovered point                            |
| `cursor`    | `chart-cursor`                                            | `<path>`   | Hover cursor                                           |
| `tooltip`   | `chart-tooltip-wrapper`                                   | `<div>`    | Floating wrapper around the tooltip panel              |
| `label`     | `chart-label`                                             | `<text>`   | `ChartLabel` text                                      |
| `legend`    | `chart-legend`                                            | `<ul>`     | Legend drawn from the `legend` prop                    |

## Styling Reference

### Slots

- `base` → `[data-slot="composed-chart"]` – block container. The chart fills its width unless you set `width`
- `surface` → `[data-slot="chart-surface"]` – the `<svg>`
- `overlay` → `[data-slot="chart-overlay"]` – layer over the svg that positions the tooltip
- `grid` → `[data-slot="chart-grid"]` – lines behind the plot, `stroke-muted` at 0.15 stroke opacity
- `axis` → `[data-slot="chart-x-axis"]` – one group per axis (`chart-y-axis` for y)
- `axisLine` → `[data-slot="chart-axis-line"]` – axis line, hidden
- `tickLine` → `[data-slot="chart-tick-line"]` – tick marks, hidden
- `tick` → `[data-slot="chart-tick"]` – axis label text, `fill-muted text-[10px]`
- `series` → `[data-slot="chart-bar"]` – group around each series (`chart-line`, `chart-area` for the others), empty by default
- `dot` → `[data-slot="chart-dot"]` – point markers of lines and areas, off by default. Set `dot` on a series to show them
- `activeDot` → `[data-slot="chart-active-dot"]` – circle at the hovered point, with a 2px `stroke-surface` ring
- `cursor` → `[data-slot="chart-cursor"]` – hover guide. A dashed 1px line, or a faint band when the chart has bars
- `label` → `[data-slot="chart-label"]` – `ChartLabel` text, `fill-muted text-[10px]`
- `tooltip` → `[data-slot="chart-tooltip-wrapper"]` – floating wrapper around the tooltip panel
- `legend` → `[data-slot="chart-legend"]` – legend drawn from the `legend` prop. With it, `base` becomes a flex row or column

### CSS Classes

HareUI follows the [BEM](https://getbem.com/) methodology to keep component variants and states reusable and easy to customize. The ComposedChart component uses these CSS classes ([View source styles](https://github.com/alexzvn/hareui/blob/main/packages/vue/src/components/chart/chart.css)):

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

### ComposedChart

<ApiTable component="ComposedChart" kind="props" />

<ApiTable component="ComposedChart" kind="slots" />

### ChartBar

<ApiTable component="ChartBar" kind="props" />

<ApiTable component="ChartBar" kind="slots" />

### ChartLine

<ApiTable component="ChartLine" kind="props" />

<ApiTable component="ChartLine" kind="slots" />

### ChartArea

<ApiTable component="ChartArea" kind="props" />

<ApiTable component="ChartArea" kind="slots" />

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

<ApiTheme component="ComposedChart" />

## Accessibility

- With a `ChartTooltip`, the chart joins the tab order with `role="application"`. Name it with `aria-label` on the chart. <kbd>←</kbd>/<kbd>→</kbd> (or <kbd>↑</kbd>/<kbd>↓</kbd>) move between points, <kbd>Home</kbd>/<kbd>End</kbd> jump to the first and last, and <kbd>Escape</kbd> hides the tooltip.
- The tooltip panel is a polite live region (`role="status"`), so screen readers announce each value as it changes.
- The drawn shapes are hidden from screen readers. Put the key numbers in text next to the chart, as the examples do.
- Animations are skipped when the user prefers reduced motion.
- Don't rely on color alone. Pair each series with a legend label (`legend` or `ChartLegend`).

## Related Components

<RelatedComponents :components="['line-chart', 'bar-chart', 'area-chart', 'chart-tooltip', 'chart-legend']" />
