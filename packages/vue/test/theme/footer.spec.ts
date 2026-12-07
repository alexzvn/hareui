import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'

import Footer from '@/components/footer/Footer.vue'

describe('Footer theme', () => {
  it('applies the BEM classes to every part', () => {
    const wrapper = mount(Footer, {
      slots: {
        top: () => h('p', 'Top'),
        left: () => h('p', 'Left'),
        default: () => h('p', 'Center'),
        right: () => h('p', 'Right'),
        bottom: () => h('p', 'Bottom'),
      },
    })

    expect(wrapper.classes()).toEqual(['h-footer'])

    for (const part of ['top', 'container', 'left', 'center', 'right', 'bottom'])
      expect(wrapper.get(`[data-slot="footer-${part}"]`).classes()).toEqual([`h-footer__${part}`])
  })
})
