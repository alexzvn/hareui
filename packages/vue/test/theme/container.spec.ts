import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import Container from '@/components/container/Container.vue'

describe('Container theme', () => {
  it('applies the BEM class, a `class` utility merged on top', () => {
    expect(mount(Container, { props: { class: 'max-w-7xl' } }).classes()).toEqual([
      'h-container',
      'max-w-7xl',
    ])
  })
})
