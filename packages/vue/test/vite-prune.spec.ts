import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { build, createLogger, createServer } from 'vite'
import type { Plugin, ResolvedConfig, ViteDevServer } from 'vite'
import { afterEach, describe, expect, it } from 'vitest'

import type { HareUIPluginOptions } from '@/vite'
import { hareui } from '@/vite'
import { createNameResolver } from '@/viteComponents'
import { createStylesheet, findComponents, getStyleDirs, hareuiStyles } from '@/viteStyles'

const stylesheet = readFileSync(
  join(dirname(fileURLToPath(import.meta.url)), '../src/styles/index.css'),
  'utf8',
)

const packages = { 'tw-animate-css': '/tw-animate.css' }

const getComponentImports = (css: string) => {
  return [...css.matchAll(/@import ["'][^"']*\/components\/([\w-]+)\/\1\.css["']/g)].map(
    ([, dir]) => dir!,
  )
}

describe('style dependencies', () => {
  it('pulls in the stylesheets of the components a component renders', () => {
    expect([...getStyleDirs(['Select'])]).toEqual(
      expect.arrayContaining([
        'select',
        'list-box',
        'label',
        'description',
        'field-error',
        'error-message',
        'fieldset',
        'form-field',
      ]),
    )

    expect(getStyleDirs(['Select']).has('calendar')).toBe(false)
  })

  it('keeps a small component to the stylesheets it renders', () => {
    const button = getStyleDirs(['Button'])

    expect(button.has('button')).toBe(true)
    expect(button.has('tabs')).toBe(false)
    expect(button.has('calendar')).toBe(false)
  })

  it('keeps component imports in the order of styles/index.css', () => {
    const styleDirs = getStyleDirs(['DatePicker', 'Toolbar', 'NumberStepper'])
    const css = createStylesheet(styleDirs, packages)

    expect(getComponentImports(css)).toEqual(
      getComponentImports(stylesheet).filter((dir) => styleDirs.has(dir)),
    )

    expect(getComponentImports(css).indexOf('calendar')).toBeLessThan(
      getComponentImports(css).indexOf('date-picker'),
    )

    expect(getComponentImports(css).indexOf('button')).toBeLessThan(
      getComponentImports(css).indexOf('number-stepper'),
    )
  })

  it('keeps only the base, focus, utilities and variants stylesheets when nothing is used', () => {
    const css = createStylesheet(new Set(), packages)

    expect(getComponentImports(css)).toEqual([])
    expect(css).toContain('@import "/tw-animate.css";')
    expect(css).toMatch(/@import "[^"]*\/styles\/base\.css" layer\(base\);/)
    expect(css).toMatch(/@import "[^"]*\/styles\/focus\.css" layer\(utilities\);/)
    expect(css).toMatch(/@import "[^"]*\/styles\/utilities\.css";/)
    expect(css).toMatch(/@import "[^"]*\/styles\/variants\.css";/)
  })

  it('scans the sources of used components only', () => {
    const css = createStylesheet(getStyleDirs(['Tabs']), packages)

    expect(css).toMatch(/@source "[^"]*\/src";/)
    expect(css).toMatch(/@source not "[^"]*\/components\/calendar";/)
    expect(css).not.toMatch(/@source not "[^"]*\/components\/(tabs|scroll-shadow)";/)
  })
})

describe('findComponents', () => {
  const resolveName = createNameResolver({ prefix: 'H', aliases: { Btn: 'Button' } })

  it('counts prefixed and aliased template tags, not native elements', () => {
    const sfc = `<template>
  <HCard>
    <h-date-picker />
    <btn>Save</btn>
    <select><option /></select>
    <Chip />
  </HCard>
</template>`

    expect(findComponents({ code: sfc, file: '/app/App.vue' }, resolveName)).toEqual(
      new Set(['Card', 'DatePicker', 'Button']),
    )
  })

  it('ignores native elements when there is no prefix', () => {
    const sfc = `<template>
  <form><input /><select /><button /></form>
  <Button />
</template>`

    expect(findComponents({ code: sfc, file: '/app/App.vue' }, createNameResolver({}))).toEqual(
      new Set(['Button']),
    )
  })

  it('counts named imports from the package and its subpath entries', () => {
    const code = `import { AreaChart, type ChartConfig } from '@hareui/vue/charts'
import { Tabs as AppTabs, createHareUI } from '@hareui/vue'
import type { Select } from '@hareui/vue'`

    expect(findComponents({ code, file: '/app/main.ts' }, resolveName)).toEqual(
      new Set(['AreaChart', 'Tabs']),
    )

    expect(getStyleDirs(['AreaChart']).has('chart')).toBe(true)
  })

  it('counts every component of an entry imported as a namespace', () => {
    const found = findComponents(
      { code: `import * as Charts from '@hareui/vue/charts'`, file: '/app/x.ts' },
      resolveName,
    )

    expect(found.has('AreaChart')).toBe(true)
    expect(found.has('Button')).toBe(false)
  })

  it('ignores type-only references such as a generated components.d.ts', () => {
    const code = `HSelect: typeof import('@hareui/vue')['Select']\nconst lazy = () => import('@hareui/vue/charts')`
    const found = findComponents({ code, file: '/app/components.ts' }, resolveName)

    expect(found.has('Select')).toBe(false)
    expect(found.has('AreaChart')).toBe(true)
  })
})

describe('hareui({ prune })', () => {
  const roots: string[] = []
  const servers: ViteDevServer[] = []

  afterEach(async () => {
    await Promise.all(servers.splice(0).map((server) => server.close()))
    roots.splice(0).forEach((root) => rmSync(root, { recursive: true, force: true }))
  })

  const createProject = (files: Record<string, string>) => {
    const root = mkdtempSync(join(tmpdir(), 'hareui-prune-'))
    roots.push(root)

    Object.entries({ 'main.css': `@import '@hareui/vue';\n`, 'hareui.ts': '', ...files }).forEach(
      ([file, content]) => {
        mkdirSync(dirname(join(root, file)), { recursive: true })
        writeFileSync(join(root, file), content)
      },
    )

    return root
  }

  const readStylesheet = (root: string, command: 'build' | 'serve') => {
    return getComponentImports(
      readFileSync(join(root, `.cache/hareui/styles-${command}.css`), 'utf8'),
    )
  }

  const buildProject = async (root: string, plugins: Plugin[]) => {
    const warnings: string[] = []
    const logger = createLogger('silent')
    logger.warn = (message) => void warnings.push(message)

    await build({
      root,
      configFile: false,
      customLogger: logger,
      cacheDir: join(root, '.cache'),
      resolve: { alias: { '@hareui/vue': join(root, 'hareui.ts') } },
      build: { write: false, minify: false, rolldownOptions: { input: join(root, 'main.js') } },
      plugins,
    })

    return warnings
  }

  const serve = async (files: Record<string, string>, options: HareUIPluginOptions) => {
    const root = createProject(files)

    const server = await createServer({
      root,
      configFile: false,
      logLevel: 'silent',
      appType: 'custom',
      cacheDir: join(root, '.cache'),
      server: { middlewareMode: true, ws: false, preTransformRequests: false },
      resolve: { alias: { '@hareui/vue': join(root, 'hareui.ts') } },
      plugins: [hareui({ ...options, components: false })],
    })

    servers.push(server)
    await server.transformRequest('/main.css')

    return {
      server,
      root,
      read: () => readStylesheet(root, 'serve'),
    }
  }

  it('builds the stylesheet from the components the project uses', async () => {
    const { read } = await serve(
      { 'src/App.vue': `<template><HSelect /></template>` },
      { prefix: 'H', prune: true },
    )

    expect(read()).toContain('select')
    expect(read()).toContain('list-box')
    expect(read()).not.toContain('calendar')
  })

  it('keeps safelisted components that no file uses', async () => {
    const { read } = await serve({}, { prune: { safelist: ['Calendar'] } })

    expect(read()).toEqual(['calendar'])
  })

  it('keeps no component stylesheet when the project uses none', async () => {
    const { read } = await serve({ 'src/App.vue': `<template><div /></template>` }, { prune: true })

    expect(read()).toEqual([])
  })

  it('adds a component once a served file starts using it', async () => {
    const { server, root, read } = await serve({}, { prune: true })
    writeFileSync(join(root, 'lazy.ts'), `import { Calendar } from '@hareui/vue'\n`)
    await server.transformRequest('/lazy.ts')

    expect(read()).toEqual(['calendar'])
  })

  it('rebuilds the stylesheet from what is used now on each watch rebuild', async () => {
    const root = createProject({
      'hareui.ts': 'export const Calendar = {}\nexport const Tabs = {}\n',
      'main.js': `import './main.css'\nimport './src/app.js'\n`,
      'src/app.js': `import { Calendar } from '@hareui/vue'\nconsole.log(Calendar)\n`,
      'src/App.vue': `<template><HSelect /></template>`,
    })

    const plugins = hareui({ prefix: 'H', components: false, prune: { scan: ['src'] } })

    expect(await buildProject(root, plugins)).toEqual([])
    expect(readStylesheet(root, 'build')).not.toContain('chip')

    writeFileSync(join(root, 'src/App.vue'), `<template><HSelect /><HChip /></template>`)

    writeFileSync(
      join(root, 'src/app.js'),
      `import { Calendar, Tabs } from '@hareui/vue'\nconsole.log(Calendar, Tabs)\n`,
    )

    expect(await buildProject(root, plugins)).toEqual([])

    expect(readStylesheet(root, 'build')).toEqual(
      expect.arrayContaining(['chip', 'select', 'tabs', 'calendar']),
    )
  })

  it('warns about a used component only in files outside prune.scan', async () => {
    const root = createProject({
      'hareui.ts': 'export const Calendar = {}\n',
      'main.js': `import './main.css'\nimport './lib/use.js'\n`,
      'lib/use.js': `import { Calendar } from '@hareui/vue'\nconsole.log(Calendar)\n`,
      'src/app.js': '',
    })

    const warnings = await buildProject(
      root,
      hareui({ components: false, prune: { scan: ['src'] } }),
    )

    expect(warnings.join('\n')).toContain(
      'Calendar is used in lib/use.js, which prune.scan does not cover',
    )
  })

  it('warns when a CSS file pulled in by @import imports the stylesheet', async () => {
    const root = createProject({
      'main.css': `@import './theme/hareui.css';\n`,
      'theme/hareui.css': `@import '@hareui/vue';\n`,
      'main.js': `import './main.css'\n`,
    })

    const warnings = await buildProject(root, hareui({ components: false, prune: true }))

    expect(warnings.join('\n')).toContain(
      "theme/hareui.css imports '@hareui/vue', but another CSS file pulls it in with @import",
    )
  })

  it('does not read test files when scanning', async () => {
    const root = createProject({
      'main.js': `import './main.css'\n`,
      'src/App.vue': `<template><HSelect /></template>`,
      'src/App.test.ts': `import { Calendar } from '@hareui/vue'\n`,
      'tests/fixtures/Page.vue': `<template><HTabs /></template>`,
    })

    await buildProject(root, hareui({ prefix: 'H', components: false, prune: true }))

    expect(readStylesheet(root, 'build')).toContain('select')
    expect(readStylesheet(root, 'build')).not.toContain('calendar')
    expect(readStylesheet(root, 'build')).not.toContain('tabs')
  })

  it("resolves the stylesheet's package imports with the app's own Vite config", async () => {
    const root = createProject({})
    const plugin = hareuiStyles({}, createNameResolver({}))

    const config = {
      root,
      command: 'build',
      cacheDir: join(root, '.cache'),
      publicDir: join(root, 'public'),
      build: { outDir: 'dist' },
      createResolver: () => async (spec: string) => `/app-vite/${spec}.css`,
    }

    ;(plugin.configResolved as (config: ResolvedConfig) => void)(
      config as unknown as ResolvedConfig,
    )

    await (plugin.buildStart as () => Promise<void>).call({ environment: { name: 'client' } })

    expect(readFileSync(join(root, '.cache/hareui/styles-build.css'), 'utf8')).toContain(
      '@import "/app-vite/tw-animate-css.css";',
    )
  })

  it('rejects a safelisted name that is not a component', () => {
    expect(() => hareui({ prune: { safelist: ['Calender'] } })).toThrow(
      '[hareui] prune.safelist lists "Calender", which is not a HareUI component.',
    )
  })
})
