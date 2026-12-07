const STATIC_IMPORT = /^\s*(?:import|export)\s+(type\s+)?(?:([^'"]*?)\s*from\s*)?['"]([^'"]+)['"]/gm
const DYNAMIC_IMPORT = /\bimport\(\s*['"]([^'"]+)['"]\s*\)/g
const TYPE_ONLY_CLAUSE = /^\{(?:\s*type\s+[\w$]+(?:\s+as\s+[\w$]+)?\s*,?)+\s*\}$/

export const getRuntimeImports = (source: string) => {
  const staticImports = [...source.matchAll(STATIC_IMPORT)]
    .filter(([, type, clause = '']) => !type && !TYPE_ONLY_CLAUSE.test(clause.trim()))
    .map(([, , , spec]) => spec!)

  const dynamicImports = [...source.matchAll(DYNAMIC_IMPORT)].map(([, spec]) => spec!)

  return [...staticImports, ...dynamicImports]
}
