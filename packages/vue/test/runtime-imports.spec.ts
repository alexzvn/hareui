import { getRuntimeImports } from '#build/runtimeImports'
import { describe, expect, it } from 'vitest'

describe('getRuntimeImports', () => {
  it('follows runtime imports only, not type-only ones', () => {
    const source = `import { type A, type B as C } from './types'
export { type X } from './x'
import type D from './d'
import {
  type E,
  type G,
} from './multiline'
import { type F, H } from './mixed'
import './side.css'
const lazy = () => import('./lazy')`

    expect(getRuntimeImports(source)).toEqual(['./mixed', './side.css', './lazy'])
  })
})
