import type { ComponentResolver, Options as ComponentsOptions } from 'unplugin-vue-components/types'
import Components from 'unplugin-vue-components/vite'
import type { Plugin } from 'vite'

import type { HareUIConfig } from './config'
import { createNameResolver } from './viteComponents'
import { hareuiMapWorker } from './viteMapWorker'
import { hareuiStyles } from './viteStyles'

export { hareuiMapWorker }

/** Options for `HareUIResolver`, the unplugin-vue-components resolver for HareUI components. */
export type HareUIResolverOptions = {
  /**
   * Prefix of HareUI components in templates. `'H'` resolves `<HButton>` and `<h-button>` to `Button`.
   * Kebab-case (`'h-'`) is accepted and converted to PascalCase.
   * @defaultValue ''
   */
  prefix?: string
  /**
   * Extra template names for HareUI components, as `{ tag: componentName }`. `{ Btn: 'Button' }` resolves
   * `<Btn>` and `<btn>` to `Button`. Keys get no `prefix`; kebab-case keys are converted to PascalCase.
   * An unknown component name throws when the plugin starts.
   */
  aliases?: Record<string, string>
}

/** Options for `prune`, the `hareui()` option that ships only the CSS of the components the app uses. */
export type HareUIPruneOptions = {
  /**
   * Component names whose CSS ships even when no file uses them, for components picked at runtime
   * (`<component :is>` with a string, components rendered by a dependency). Names don't take `prefix`.
   * An unknown name throws when the plugin starts.
   * @defaultValue []
   */
  safelist?: string[]
  /**
   * Folders to read for used components, relative to the Vite root. `node_modules`, dot folders, `test`, `tests`,
   * `__tests__`, `*.test.*` and `*.spec.*` files, `publicDir`, `build.outDir` and `cacheDir` are skipped. The build
   * warns about a used component in a file outside these folders.
   * @defaultValue ['.']
   */
  scan?: string[]
}

/** Options for the `hareui()` Vite plugin; also accepts every `HareUIResolverOptions` key. */
export type HareUIPluginOptions = {
  /**
   * App-wide component theme overrides, same shape as `createHareUI({ ui })`. Applied above the default
   * themes and below `createHareUI({ ui })`. Inlined at build time, so values must be JSON-serializable.
   */
  ui?: HareUIConfig['ui']
  /**
   * Options for [unplugin-vue-components](https://github.com/unplugin/unplugin-vue-components); the HareUI
   * resolver is appended to `resolvers`. `false` disables component auto import.
   */
  components?: ComponentsOptions | false
  /**
   * Ship only the CSS of the HareUI components the app imports or uses as template tags, plus the components
   * they render, instead of every component's CSS. Applies to `@import '@hareui/vue'` in a CSS file Vite loads.
   * Off by default because components picked at runtime can't be seen; list those in `safelist`.
   * @defaultValue false
   */
  prune?: boolean | HareUIPruneOptions
} & HareUIResolverOptions

/**
 * unplugin-vue-components resolver for HareUI components, for setups that register unplugin-vue-components themselves.
 * Chart components resolve to `@hareui/vue/charts`.
 */
export const HareUIResolver = (options: HareUIResolverOptions = {}): ComponentResolver => {
  return { type: 'component', resolve: createNameResolver(options) }
}

/**
 * Vite plugin: auto-imports HareUI components (optionally prefixed or aliased), applies app-wide theme overrides,
 * serves the maplibre-gl worker to `Map` when `maplibre-gl` is installed and, with `prune`, ships only the CSS of
 * the components the app uses.
 */
export const hareui = (options: HareUIPluginOptions = {}): Plugin[] => {
  const plugins: Plugin[] = [hareuiMapWorker()]
  const { ui } = options
  if (ui) {
    // `useComponentUI` reads this global; Vite's `define` also reaches the pre-bundled `@hareui/vue`.
    plugins.push({
      name: 'hareui:ui',
      config: () => ({ define: { __HAREUI_UI__: JSON.stringify(ui) } }),
    })
  }

  if (options.components !== false) {
    const { resolvers = [], ...rest } = options.components ?? {}
    plugins.push(
      Components({
        ...rest,
        resolvers: [
          ...resolvers,
          HareUIResolver({ prefix: options.prefix, aliases: options.aliases }),
        ],
      }),
    )
  }

  const { prune } = options
  if (prune) plugins.push(hareuiStyles(prune === true ? {} : prune, createNameResolver(options)))

  return plugins
}

export default hareui
