import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import Main from '@/components/main/Main.vue'

describe('Main theme', () => {
  it('applies the BEM class', () => {
    expect(mount(Main).classes()).toEqual(['h-main'])
  })
})
