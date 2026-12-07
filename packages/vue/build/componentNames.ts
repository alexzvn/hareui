import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import type { Plugin } from 'vite'

const VIRTUAL_ID = 'virtual:hareui-component-names'
const RESOLVED_ID = `\0${VIRTUAL_ID}`
const srcDir = fileURLToPath(new URL('../src/', import.meta.url))

/** Package entries and the import path they are published under. */
const entries = {
  'index.ts': '@hareui/vue',
  'charts.ts': '@hareui/vue/charts',
  'carousel.ts': '@hareui/vue/carousel',
  'code-block.ts': '@hareui/vue/code-block',
  'command-palette.ts': '@hareui/vue/command-palette',
  'editor.ts': '@hareui/vue/editor',
  'editor-drag-handle.ts': '@hareui/vue/editor-drag-handle',
  'map.ts': '@hareui/vue/map',
  'markdown.ts': '@hareui/vue/markdown',
}

const publicComponents = () => {
  return Object.entries(entries).flatMap(([file, from]) => {
    const entry = readFileSync(`${srcDir}${file}`, 'utf8')

    return [...entry.matchAll(/^export \* from '\.\/components\/([\w-]+)'$/gm)].flatMap(
      ([, dir]) => {
        const source = readFileSync(`${srcDir}components/${dir}/index.ts`, 'utf8')

        return [...source.matchAll(/^export \{ default as (\w+)\b/gm)].map(([, name]) => ({
          name: name!,
          from,
          dir: dir!,
        }))
      },
    )
  })
}

/**
 * Component name → import path, for the components each entry re-exports
 * (`export * from './components/<dir>'` → `export { default as Name }`).
 */
export const componentNames = (): Record<string, string> => {
  return Object.fromEntries(
    publicComponents()
      .map(({ name, from }) => [name, from])
      .sort(([a], [b]) => a!.localeCompare(b!)),
  )
}

export const componentDirs = (): Record<string, string> => {
  return Object.fromEntries(publicComponents().map(({ name, dir }) => [name, dir]))
}

/** Serves `virtual:hareui-component-names` (the name → import path map) to the Vite plugin entry at build/test time. */
export const componentNamesPlugin = (): Plugin => {
  return {
    name: 'hareui:component-names',
    resolveId: (id) => (id === VIRTUAL_ID ? RESOLVED_ID : undefined),
    load: (id) =>
      id === RESOLVED_ID ? `export default ${JSON.stringify(componentNames())}` : undefined,
  }
}
