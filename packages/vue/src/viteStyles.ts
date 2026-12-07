import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  realpathSync,
  writeFileSync,
} from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import { dependencies, dirs } from 'virtual:hareui-component-styles'
import { normalizePath } from 'vite'
import type { DevEnvironment, Plugin, ResolvedConfig } from 'vite'
import { parse } from 'vue/compiler-sfc'
import type { SFCTemplateBlock } from 'vue/compiler-sfc'

import type { HareUIPruneOptions } from './vite'
import { components, pascalCase } from './viteComponents'
import type { createNameResolver } from './viteComponents'

type NameResolver = ReturnType<typeof createNameResolver>

type TemplateRoot = NonNullable<SFCTemplateBlock['ast']>

type TemplateElement = Extract<TemplateRoot['children'][number], { tagType: unknown }>

const packageDir = dirname(fileURLToPath(import.meta.url))
const stylesheet = join(packageDir, 'styles', 'index.css')
const SOURCE_FILE = /(?<!\.d)\.(?:vue|[cm]?[jt]sx?)$/
const TEST_FILE = /\.(?:test|spec)\.[cm]?[jt]sx?$/
const TEST_DIRS = new Set(['test', 'tests', '__tests__'])
const RELATIVE_CSS_IMPORT = /@import\s+(?:url\(\s*)?(['"])(\.{1,2}\/[^'"]+)\1/g
const CSS_MODULE = /\.css(?:\?.*)?$|[?&]lang\.css/
const RAW_QUERY = /[?&](?:raw|url)\b/
const HAREUI_STYLES_IMPORT = /@import\s+(['"])@hareui\/vue(?:\/style\.css)?\1/g

const PACKAGE_IMPORT =
  /\b(?:import|export)\s+(type\s+)?((?:[\w$]+\s*,\s*)?\{[^}]*\}|\*(?:\s+as\s+[\w$]+)?|[\w$]+)\s*from\s*['"](@hareui\/vue(?:\/[\w-]+)?)['"]/g

const DYNAMIC_PACKAGE_IMPORT =
  /(?<!\btypeof\s+)\bimport\(\s*['"](@hareui\/vue(?:\/[\w-]+)?)['"]\s*\)/g

const STYLESHEET_IMPORT = /^@import '([^']+)'(.*)$/
const COMPONENT_STYLESHEET = /^\.\.\/components\/([\w-]+)\/\1\.css$/
const ELEMENT_NODE = 1
const COMPONENT_ELEMENT = 1

const getEntryComponents = (entry: string) => {
  return [...components].filter(([, from]) => from === entry).map(([name]) => name)
}

const getImportedComponents = (clause: string, entry: string) => {
  if (clause.includes('*')) return getEntryComponents(entry)

  return (clause.match(/\{([^}]*)\}/)?.[1] ?? '')
    .split(',')
    .map((specifier) => specifier.trim())
    .filter((specifier) => !specifier.startsWith('type '))
    .map((specifier) => specifier.split(/\s+as\s+/)[0]!)
    .filter((name) => components.get(name) === entry)
}

const getComponentTags = (node: TemplateRoot | TemplateElement): string[] => {
  return node.children
    .filter((child): child is TemplateElement => child.type === ELEMENT_NODE)
    .flatMap((element) => [
      ...(element.tagType === COMPONENT_ELEMENT ? [element.tag] : []),
      ...getComponentTags(element),
    ])
}

export const findComponents = (
  { code, file }: { code: string; file: string },
  resolveName: NameResolver,
) => {
  const imported = [...code.matchAll(PACKAGE_IMPORT)]
    .filter(([, type]) => !type)
    .flatMap(([, , clause, entry]) => getImportedComponents(clause!, entry!))

  const loaded = [...code.matchAll(DYNAMIC_PACKAGE_IMPORT)].flatMap(([, entry]) =>
    getEntryComponents(entry!),
  )

  const template = file.endsWith('.vue') ? parse(code).descriptor.template?.ast : undefined
  const tagged = (template ? getComponentTags(template) : [])
    .map((tag) => resolveName(pascalCase(tag))?.name)
    .filter((name) => name !== undefined)

  return new Set([...imported, ...loaded, ...tagged])
}

export const getStyleDirs = (names: Iterable<string>) => {
  return new Set([...names].flatMap((name) => dependencies[dirs[name]!] ?? []))
}

const toCssString = (path: string) => JSON.stringify(normalizePath(path))

const createSources = (styleDirs: Set<string>) => {
  const componentsDir = join(packageDir, 'components')
  const unused = readdirSync(componentsDir).filter((dir) => !styleDirs.has(dir))

  return [
    `@source ${toCssString(packageDir)};`,
    ...unused.map((dir) => `@source not ${toCssString(join(componentsDir, dir))};`),
  ]
}

const getPackageImports = () => {
  return readFileSync(stylesheet, 'utf8')
    .split('\n')
    .map((line) => line.match(STYLESHEET_IMPORT)?.[1])
    .filter((spec) => spec !== undefined)
    .filter((spec) => !spec.startsWith('.'))
}

export const createStylesheet = (
  styleDirs: Set<string>,
  packages: Record<string, string | undefined>,
) => {
  return readFileSync(stylesheet, 'utf8')
    .split('\n')
    .flatMap((line) => {
      if (line === '@source "../";') return createSources(styleDirs)

      const [, spec, rest] = line.match(STYLESHEET_IMPORT) ?? []
      if (!spec) return [line]

      const dir = spec.match(COMPONENT_STYLESHEET)?.[1]
      if (dir && !styleDirs.has(dir)) return []

      const path = spec.startsWith('.') ? resolve(dirname(stylesheet), spec) : packages[spec]
      if (!path) throw new Error(`[hareui] cannot resolve "${spec}" from ${stylesheet}.`)

      return [`@import ${toCssString(path)}${rest}`]
    })
    .join('\n')
}

const listSourceFiles = (dir: string, skipped: Set<string>): string[] => {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name)
    if (entry.name.startsWith('.') || entry.name === 'node_modules' || skipped.has(path)) return []
    if (entry.isDirectory()) return TEST_DIRS.has(entry.name) ? [] : listSourceFiles(path, skipped)

    return SOURCE_FILE.test(entry.name) && !TEST_FILE.test(entry.name) ? [normalizePath(path)] : []
  })
}

const findNestedStylesheetImport = (code: string, file: string) => {
  const visited = new Set<string>()
  const visit = (source: string, from: string): string | undefined => {
    for (const [, , spec] of source.matchAll(RELATIVE_CSS_IMPORT)) {
      const path = resolve(dirname(from), spec!)
      if (visited.has(path) || !existsSync(path)) continue

      visited.add(path)
      const nested = readFileSync(path, 'utf8')
      if (new RegExp(HAREUI_STYLES_IMPORT.source).test(nested)) return path

      const deeper = visit(nested, path)
      if (deeper) return deeper
    }
  }

  return visit(code, file)
}

export const hareuiStyles = (
  { safelist = [], scan = ['.'] }: HareUIPruneOptions,
  resolveName: NameResolver,
): Plugin => {
  const unknown = safelist.find((name) => !components.has(name))
  if (unknown)
    throw new Error(`[hareui] prune.safelist lists "${unknown}", which is not a HareUI component.`)

  const devStylesheets = new Map<DevEnvironment, Set<string>>()
  const warned = new Set<string>()
  const nestedWarned = new Set<string>()
  let config: ResolvedConfig
  let output = ''
  let usage = new Map<string, Set<string>>()
  let styleDirs = new Set<string>()
  let packages: Promise<Record<string, string | undefined>> | undefined

  const scanProject = () => {
    const skipped = new Set(
      [resolve(config.root, config.build.outDir), config.cacheDir, config.publicDir]
        .filter((dir) => existsSync(dir))
        .map((dir) => realpathSync(dir)),
    )

    const files = scan.flatMap((dir) => {
      const path = resolve(config.root, dir)
      if (!existsSync(path))
        throw new Error(
          `[hareui] prune.scan lists "${dir}", which does not exist in ${config.root}.`,
        )

      return listSourceFiles(realpathSync(path), skipped)
    })

    return new Map(
      files.map((file) => [
        file,
        findComponents({ code: readFileSync(file, 'utf8'), file }, resolveName),
      ]),
    )
  }

  const getUsedDirs = () => {
    return getStyleDirs([...safelist, ...[...usage.values()].flatMap((names) => [...names])])
  }

  const resolvePackages = async () => {
    const resolveCss = config.createResolver({
      extensions: ['.css'],
      mainFields: ['style'],
      conditions: ['style'],
      tryIndex: false,
      preferRelative: true,
    })

    const resolved = await Promise.all(
      getPackageImports().map(async (spec) => [spec, await resolveCss(spec, stylesheet)] as const),
    )

    return Object.fromEntries(resolved)
  }

  const writeStylesheet = async () => {
    packages ??= resolvePackages()
    styleDirs = getUsedDirs()
    const content = createStylesheet(styleDirs, await packages)
    if (existsSync(output) && readFileSync(output, 'utf8') === content) return

    mkdirSync(dirname(output), { recursive: true })
    writeFileSync(output, content)
  }

  const reloadStylesheets = async () => {
    await Promise.all(
      [...devStylesheets].flatMap(([environment, ids]) =>
        [...ids]
          .map((id) => environment.moduleGraph.getModuleById(id))
          .filter((module) => module !== undefined)
          .map((module) => environment.reloadModule(module)),
      ),
    )
  }

  const isCovered = (names: Iterable<string>) => {
    return [...getStyleDirs(names)].every((dir) => styleDirs.has(dir))
  }

  return {
    name: 'hareui:styles',
    enforce: 'pre',
    configResolved(resolved) {
      config = resolved
      output = join(config.cacheDir, 'hareui', `styles-${config.command}.css`)
    },
    async buildStart() {
      usage = scanProject()
      warned.clear()
      await writeStylesheet()
    },
    transform: {
      order: 'pre',
      async handler(code, id) {
        if (CSS_MODULE.test(id) && !RAW_QUERY.test(id)) {
          const rewritten = code.replace(
            HAREUI_STYLES_IMPORT,
            (_, quote: string) => `@import ${quote}${normalizePath(output)}${quote}`,
          )

          if (rewritten === code) {
            const nested = findNestedStylesheetImport(code, id.replace(/\?.*$/, ''))
            if (nested && !nestedWarned.has(nested)) {
              nestedWarned.add(nested)

              this.warn(
                `${relative(config.root, nested)} imports '@hareui/vue', but another CSS file pulls it in with @import, so prune can't rewrite it and every component's CSS ships. Put \`@import '@hareui/vue';\` in a CSS file imported from JavaScript or a <style> block.`,
              )
            }

            return
          }

          if (this.environment.mode === 'dev')
            devStylesheets.set(
              this.environment,
              (devStylesheets.get(this.environment) ?? new Set()).add(id),
            )

          return rewritten
        }

        if (
          id.includes('?') ||
          !SOURCE_FILE.test(id) ||
          id.startsWith(`${normalizePath(packageDir)}/`)
        )
          return

        const names = findComponents({ code, file: id }, resolveName)
        if (config.command === 'build') {
          if (usage.has(id)) return

          const uncovered = [...names].filter((name) => !warned.has(name) && !isCovered([name]))
          uncovered.forEach((name) => {
            warned.add(name)

            this.warn(
              `${name} is used in ${relative(config.root, id)}, which prune.scan does not cover, so its styles are left out. Add "${name}" to prune.safelist or the file's directory to prune.scan.`,
            )
          })

          return
        }

        usage.set(id, names)
        if (devStylesheets.size === 0 || isCovered(names)) return

        await writeStylesheet()
        await reloadStylesheets()
      },
    },
  }
}
