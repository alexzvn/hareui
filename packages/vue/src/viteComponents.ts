import componentNames from 'virtual:hareui-component-names'

import type { HareUIResolverOptions } from './vite'

export const components = new Map(Object.entries(componentNames))

export const pascalCase = (value: string): string => {
  return value
    .split(/[-_]/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('')
}

const resolveAlias = ([tag, component]: [string, string]) => {
  const from = components.get(component)
  if (!from)
    throw new Error(
      `[hareui] alias "${tag}" targets "${component}", which is not a HareUI component.`,
    )

  return [pascalCase(tag), { name: component, from }] as const
}

export const createNameResolver = ({ prefix = '', aliases = {} }: HareUIResolverOptions) => {
  const namePrefix = pascalCase(prefix)
  const aliasTargets = new Map(Object.entries(aliases).map(resolveAlias))

  return (name: string) => {
    const alias = aliasTargets.get(name)
    if (alias) return alias
    if (!name.startsWith(namePrefix)) return

    const component = name.slice(namePrefix.length)
    const from = components.get(component)
    if (from) return { name: component, from }
  }
}
