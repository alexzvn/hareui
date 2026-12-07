import { existsSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

import type { Plugin } from 'vite'

import { componentDirs } from './componentNames.ts'
import { getRuntimeImports } from './runtimeImports.ts'

const VIRTUAL_ID = 'virtual:hareui-component-styles'
const RESOLVED_ID = `\0${VIRTUAL_ID}`
const srcDir = fileURLToPath(new URL('../src/', import.meta.url))
const componentsDir = join(srcDir, 'components')

const resolveSource = (spec: string, importer: string) => {
  if (!spec.startsWith('@/') && !spec.startsWith('.')) return

  const base = spec.startsWith('@/')
    ? join(srcDir, spec.slice(2))
    : resolve(dirname(importer), spec)

  return [base, `${base}.ts`, join(base, 'index.ts')].find(
    (path) => existsSync(path) && statSync(path).isFile(),
  )
}

const getComponentDir = (file: string) => {
  const path = relative(componentsDir, file)

  return path.startsWith('..') ? undefined : path.split(sep)[0]
}

const createModule = () => {
  const imports = new Map<string, string[]>()
  const getImports = (file: string) => {
    const cached = imports.get(file)
    if (cached) return cached

    const files = getRuntimeImports(readFileSync(file, 'utf8'))
      .map((spec) => resolveSource(spec, file))
      .filter((path) => path !== undefined)

    imports.set(file, files)

    return files
  }

  const getDependencyDirs = (entry: string) => {
    const visited = new Set<string>()
    const visit = (file: string) => {
      if (visited.has(file)) return

      visited.add(file)
      getImports(file).forEach(visit)
    }

    visit(entry)

    return [...new Set([...visited].map(getComponentDir).filter((dir) => dir !== undefined))].sort()
  }

  const dirs = componentDirs()
  const dependencies = Object.fromEntries(
    [...new Set(Object.values(dirs))]
      .sort()
      .map((dir) => [dir, getDependencyDirs(join(componentsDir, dir, 'index.ts'))]),
  )

  return `export const dirs = ${JSON.stringify(dirs)}\nexport const dependencies = ${JSON.stringify(dependencies)}\n`
}

export const componentStylesPlugin = (): Plugin => {
  return {
    name: 'hareui:component-styles',
    resolveId: (id) => (id === VIRTUAL_ID ? RESOLVED_ID : undefined),
    load: (id) => (id === RESOLVED_ID ? createModule() : undefined),
  }
}
