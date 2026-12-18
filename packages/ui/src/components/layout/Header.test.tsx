import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'

vi.mock('../../hooks/useEmails', () => ({
  useConfig: () => ({ data: undefined }),
  useDeleteAllEmails: () => ({ isPending: false, mutate: () => undefined }),
  useMarkAllRead: () => ({ isPending: false, mutate: () => undefined }),
  useRefreshEmails: () => ({ isRefreshing: false, refresh: () => undefined }),
}))

import { Header } from './Header'

afterEach(cleanup)

describe('Header tooltips', () => {
  // jsdom has no layout, so this checks the side the tooltip opens to. The button
  // sits at the left edge of the window: a tooltip that is centered on it, or
  // opens to the left, is cut off (#602).
  it('opens the sidebar tooltip to the right, away from the edge of the window', () => {
    render(<Header />)

    const tooltip = screen.getByText('Toggle sidebar (s)')
    expect(tooltip.getAttribute('role')).toBe('tooltip')
    expect(tooltip.classList.contains('left-full')).toBe(true)
  })
})
