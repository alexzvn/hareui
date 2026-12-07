declare module 'virtual:hareui-component-names' {
  /** Component name → import path (`'@hareui/vue'` or `'@hareui/vue/charts'`). */
  const names: Record<string, string>
  export default names
}

declare module 'virtual:hareui-component-styles' {
  const dirs: Record<string, string>
  const dependencies: Record<string, string[]>
  export { dependencies, dirs }
}
