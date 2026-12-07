---
title: Frameworks
description: Integrate HareUI with Vite, Nuxt, and other Vue-based tooling.
---

## Vite + Vue

### 1. Install Tailwind CSS v4 and HareUI

::: code-group

```bash [npm]
npm i @hareui/vue tailwindcss @tailwindcss/vite
```

```bash [pnpm]
pnpm add @hareui/vue tailwindcss @tailwindcss/vite
```

```bash [yarn]
yarn add @hareui/vue tailwindcss @tailwindcss/vite
```

```bash [bun]
bun add @hareui/vue tailwindcss @tailwindcss/vite
```

:::

### 2. Configure Vite

```ts [vite.config.ts]
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [vue(), tailwindcss()],
})
```

### 3. Import styles

```css [src/main.css]
@import 'tailwindcss';
@import '@hareui/vue';
```

### 4. Mount the app

```ts [src/main.ts]
import { createHareUI } from '@hareui/vue'
import { createApp } from 'vue'

import App from './App.vue'
import './main.css'

createApp(App).use(createHareUI()).mount('#app')
```

### 5. Use your first component

```vue [src/App.vue]
<template>
  <main class="flex min-h-screen items-center justify-center">
    <Button variant="tertiary">Hello HareUI</Button>
  </main>
</template>

<script setup lang="ts">
import { Button } from '@hareui/vue'
</script>
```

### Vite plugin (optional)

`@hareui/vue/vite` auto-imports HareUI components in templates through [unplugin-vue-components](https://github.com/unplugin/unplugin-vue-components), applies app-wide theme overrides at build time and can ship only the CSS of the components you use. With it, you can drop the `import { Button } from '@hareui/vue'` lines.

```ts [vite.config.ts]
import hareui from '@hareui/vue/vite'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    vue(),
    tailwindcss(),
    hareui({
      prefix: 'H', // <HButton> / <h-button>; default '' keeps <Button>
      ui: { button: { slots: { base: 'uppercase' }, defaultVariants: { size: 'lg' } } },
    }),
  ],
})
```

`hareui` is both the default and a named export.

| Option       | Type                                                  | Default | Description                                                                                                                                                                                                       |
| ------------ | ----------------------------------------------------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `prefix`     | `string`                                              | `''`    | Template prefix for HareUI components. `'H'` resolves `<HButton>` and `<h-button>` to `Button`. Kebab-case (`'h-'`) is accepted.                                                                                  |
| `aliases`    | `Record<string, string>`                              | `{}`    | Extra tag names, as `{ tag: componentName }`. See [Aliases](#aliases).                                                                                                                                            |
| `ui`         | same as `createHareUI({ ui })`                        | —       | App-wide theme overrides, inlined at build time, so values must be JSON-serializable. Applied above the theme files and below `createHareUI({ ui })`. See [Precedence](/docs/getting-started/theming#precedence). |
| `components` | unplugin-vue-components options \| `false`            | `{}`    | Forwarded to unplugin-vue-components (`dts`, `dirs`, extra `resolvers`, …); the HareUI resolver is appended to `resolvers`. `false` turns auto import off.                                                        |
| `prune`      | `boolean \| { safelist?: string[], scan?: string[] }` | `false` | Ship only the CSS of the components the app uses. See [Pruning CSS](#pruning-css).                                                                                                                                |

Already registering unplugin-vue-components yourself? Add `HareUIResolver` to its `resolvers` instead:

```ts [vite.config.ts]
import { HareUIResolver } from '@hareui/vue/vite'
import Components from 'unplugin-vue-components/vite'

export default defineConfig({
  plugins: [vue(), tailwindcss(), Components({ resolvers: [HareUIResolver({ prefix: 'H' })] })],
})
```

To prune CSS in this setup, add `hareui({ components: false, prune: true })` and give it the same `prefix` and `aliases` as `HareUIResolver`. Without them, `prune` doesn't recognize `<HButton>` or your aliases, and leaves their CSS out.

#### Aliases

`aliases` gives a HareUI component another tag name. The alias is imported like any other component, so it stays tree-shaken. `HareUIResolver` takes the same option.

```ts [vite.config.ts]
hareui({
  prefix: 'H',
  aliases: { Btn: 'Button', 'text-input': 'TextField' },
})
```

```vue
<template>
  <Btn variant="secondary">Save</Btn>
  <TextInput label="Name" />
</template>
```

- Keys are tag names. `<Btn>` and `<btn>` both resolve. Kebab-case keys work too.
- `prefix` doesn't apply to alias keys, so `<HBtn>` doesn't resolve.
- Values are HareUI component names. An unknown name stops the build with an error naming the alias.
- The generated `components.d.ts` types `Btn` as `Button`.

An alias renames a component. To also give it default props or classes, make a [preset](/docs/getting-started/composition#presets) with `defineAlias`.

#### Pruning CSS

`@import '@hareui/vue'` brings in the CSS of every HareUI component, and Tailwind keeps all of it, used or not. With `prune`, the plugin builds that stylesheet from only the components your app uses, plus the components they render (`Select` brings `ListBox`, `Label`, `FieldError`, …). The base styles, focus rings, utilities and variants stay. An app that uses only `Select` goes from about 750 kB of CSS to about 95 kB.

```ts [vite.config.ts]
hareui({
  prefix: 'H',
  prune: true,
})
```

A component counts as used when a `.vue`, `.ts` or `.js` file under the project root:

- imports it from `@hareui/vue` or a subpath such as `@hareui/vue/charts` (`import * as Charts from '@hareui/vue/charts'` counts every chart),
- or uses it as a tag in a template, with your `prefix` or an alias (`<HSelect>`, `<h-select>`, `<Btn>`).

Type-only imports don't count.

Keep `@import '@hareui/vue';` (or `@hareui/vue/style.css`) in a CSS file that Vite loads itself: one imported from JavaScript, linked from `index.html` or written in a `<style>` block. If that import sits in a CSS file that another CSS file pulls in with `@import`, Tailwind reads it from disk, the full stylesheet ships, and the build warns about it.

The plugin reads your files, so it can't see a component picked at runtime: a name in `<component :is="'HTabs'">`, or a component that a package in `node_modules` renders. List those in `safelist`:

```ts [vite.config.ts]
hareui({
  prune: {
    safelist: ['Tabs', 'Modal'], // component names, without your prefix
    scan: ['src', '../shared/ui'], // folders to read, relative to the Vite root
  },
})
```

- `safelist` takes component names. A name that isn't a HareUI component stops the build with an error.
- `scan` defaults to the whole Vite root. It skips `node_modules`, dot folders, `public`, the build output, test folders (`test`, `tests`, `__tests__`) and test files (`*.test.ts`, `*.spec.ts`, …), because tests often import every component. Set it when your components live elsewhere, such as a sibling package in a monorepo.
- The build warns about a used component that `scan` doesn't cover and leaves its CSS out. Add the component to `safelist` or the folder to `scan`.
- During `vite dev`, the stylesheet updates when a file starts using a new component. Under `vite build --watch`, each rebuild reads the `scan` folders again.
- Using `HareUIResolver` with your own unplugin-vue-components? Pass the same `prefix` and `aliases` to `hareui()`, as shown [above](#vite-plugin-optional).

`prune` is off by default because a runtime-picked component would otherwise lose its styles without any error. Turn it on once you've checked that your app doesn't pick components by name at runtime, or after listing those in `safelist`.

## Nuxt

HareUI has no Nuxt module. Register it as a plain Vue plugin and load the CSS through Nuxt's config.

### 1. Install dependencies

::: code-group

```bash [npm]
npm i @hareui/vue tailwindcss @tailwindcss/vite
```

```bash [pnpm]
pnpm add @hareui/vue tailwindcss @tailwindcss/vite
```

```bash [yarn]
yarn add @hareui/vue tailwindcss @tailwindcss/vite
```

```bash [bun]
bun add @hareui/vue tailwindcss @tailwindcss/vite
```

:::

### 2. Import styles

```css [assets/main.css]
@import 'tailwindcss';
@import '@hareui/vue';
```

### 3. Register the plugin

```ts [plugins/hareui.ts]
import { createHareUI } from '@hareui/vue'

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(createHareUI())
})
```

### 4. Wire up Nuxt config

```ts [nuxt.config.ts]
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  css: ['~/assets/main.css'],
  vite: {
    plugins: [tailwindcss()],
  },
})
```

::: tip
The plugin step is optional, same as in Vite. Skip it unless you need `createHareUI({ ui })` for app-wide theme overrides — see [Theming](/docs/getting-started/theming).
:::

## Other Frameworks

HareUI components are Vue single-file components. There is no standalone stylesheet to drop into a non-Vue project — HareUI requires Vue 3.5+.

## Next Steps

- [Quick Start](/docs/getting-started/quick-start) - The fastest setup path
- [Theming](/docs/getting-started/theming) - Customize colors and tokens
- [Composition](/docs/getting-started/composition) - Slots, scoped slot props, and the `as` prop
- [Components](/docs/components/button) - Explore all available components
