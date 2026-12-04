import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import DashboardGroup from '@/components/dashboard-group/DashboardGroup.vue'

describe('DashboardGroup theme', () => {
  it('applies the BEM class, a `class` utility merged on top', () => {
    expect(mount(DashboardGroup, { props: { class: 'relative' } }).classes()).toEqual([
      'h-dashboard-group',
      'flex',
      'relative',
    ])
  })
})
