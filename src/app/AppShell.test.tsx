import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { findAccessibilityViolations } from '../test/axe'
import { renderAppAt } from '../test/renderWithRouter'

describe('App shell', () => {
  it('shows the five bottom navigation links in order', () => {
    renderAppAt('/')
    const navigation = screen.getByRole('navigation', { name: 'Main' })
    const linkNames = within(navigation).getAllByRole('link').map((link) => link.textContent)
    expect(linkNames).toEqual(['Home', 'Wardrobe', 'Try', 'Saved', 'Profile'])
  })

  it('marks the current page and moves between pages', async () => {
    renderAppAt('/')
    const navigation = screen.getByRole('navigation', { name: 'Main' })
    expect(within(navigation).getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page')
    await userEvent.click(within(navigation).getByRole('link', { name: 'Wardrobe' }))
    expect(await screen.findByRole('heading', { level: 1, name: 'Wardrobe' })).toBeInTheDocument()
    expect(within(navigation).getByRole('link', { name: 'Wardrobe' })).toHaveAttribute('aria-current', 'page')
  })

  it('offers a skip link to the main content', () => {
    renderAppAt('/')
    expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute('href', '#main-content')
  })

  it('shows a friendly page for unknown addresses', async () => {
    renderAppAt('/does-not-exist')
    expect(await screen.findByText("We couldn't find that page")).toBeInTheDocument()
  })

  it.each(['/', '/wardrobe', '/try', '/saved', '/profile', '/design-kit'])(
    'has no automatic accessibility violations on %s',
    async (path) => {
      const { container } = renderAppAt(path)
      await screen.findByRole('navigation', { name: 'Main' })
      expect(await findAccessibilityViolations(container)).toEqual([])
    },
  )
})
