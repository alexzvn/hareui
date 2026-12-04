/** Theme slots of the polar parts (BEM classes of ./chart.css); PieChart, RadarChart and RadialChart themes spread them next to `chartSlots`. */
export const polarSlots = {
  /** `ChartPolarGrid` polygons, circles and spokes. */
  polarGrid: 'h-chart__polar-grid',
  /** `ChartPolarAngleAxis` labels around the chart. */
  angleTick: 'h-chart__angle-tick',
  /** `ChartPolarRadiusAxis` line. */
  radiusAxisLine: 'h-chart__radius-axis-line',
  /** `ChartPolarRadiusAxis` labels. */
  radiusTick: 'h-chart__radius-tick',
  /** Pie slices and radial bars. Unlike SVG, no stroke unless the series sets one. */
  sector: 'h-chart__sector',
  /** Track behind radial bars (`background` prop). */
  radialBarBackground: 'h-chart__radial-bar-background',
  /** `ChartRadar` outline and fill. */
  radar: '',
}

/** `#center` content of PieChart and RadialChart: HTML centered on the chart center (positioned in ChartPolarCenter). */
export const polarCenterSlots = {
  center: 'h-chart__center',
}
