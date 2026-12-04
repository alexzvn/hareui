/** Theme slots shared by every chart root, mapped to the BEM classes of ./chart.css; root themes spread them and override what differs. */
export const chartSlots = {
  base: 'h-chart',
  surface: 'h-chart__surface',
  // The overlay and tooltip positioning sits in ChartSurface / ChartTooltip, so it survives `unstyled`.
  overlay: '',
  grid: 'h-chart__grid',
  axis: '',
  // Axis and tick lines are hidden; set `stroke-*` here to show them.
  axisLine: 'h-chart__axis-line',
  tickLine: 'h-chart__tick-line',
  tick: 'h-chart__tick',
  /** Hover cursor: a dashed line (`data-kind="line"`), or a translucent band (`data-kind="band"`) in bar charts. */
  cursor: 'h-chart__cursor',
  /** Group of one series (area, line, bars, pie, radar, …). */
  series: '',
  dot: '',
  activeDot: 'h-chart__active-dot',
  /** `ChartLabel` text. */
  label: 'h-chart__label',
  // Positioned with a translate in SVG (physical) coordinates.
  tooltip: 'h-chart__tooltip',
  /** In-chart `ChartLegend` drawn from the root's `legend` prop. */
  legend: '',
}
