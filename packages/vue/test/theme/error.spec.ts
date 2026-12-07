import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'

import Error from '@/components/error/Error.vue'

describe('Error theme', () => {
  it('applies the BEM classes to every part', () => {
    const wrapper = mount(Error, {
      props: { error: { statusCode: 404, statusMessage: 'Not found', message: 'Gone' } },
      slots: { leading: () => h('svg') },
    })

    expect(wrapper.classes()).toEqual(['h-error'])

    for (const part of ['leading', 'status-code', 'status-message', 'message', 'links'])
      expect(wrapper.get(`[data-slot="error-${part}"]`).classes()).toEqual([`h-error__${part}`])
  })
})
