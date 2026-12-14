import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { findAccessibilityViolations } from '../test/axe'
import { renderAppAt } from '../test/renderWithRouter'

describe('Sign-in gate', () => {
  it('sends signed-out users to Welcome', async () => {
    const { router } = renderAppAt('/home', { isSignedIn: false })
    expect(await screen.findByRole('button', { name: 'Build my wardrobe' })).toBeInTheDocument()
    expect(router.state.location.pathname).toBe('/welcome')
  })

  it('sends signed-in users away from Welcome to Home', async () => {
    const { router } = renderAppAt('/welcome')
    await screen.findByRole('navigation', { name: 'Main' })
    expect(router.state.location.pathname).toBe('/home')
  })

  it('logs out back to Welcome', async () => {
    const { router } = renderAppAt('/profile')
    await userEvent.click(await screen.findByRole('button', { name: 'Log out' }))
    expect(router.state.location.pathname).toBe('/welcome')
  })
})

describe('Bottom bar', () => {
  it('has the four PRD tabs in order', async () => {
    renderAppAt('/home')
    const navigation = await screen.findByRole('navigation', { name: 'Main' })
    const linkNames = within(navigation).getAllByRole('link').map((link) => link.textContent)
    expect(linkNames).toEqual(['Home', 'Wardrobe', 'Saved', 'Profile'])
  })

  it('marks the current tab and moves between tabs', async () => {
    renderAppAt('/home')
    const navigation = await screen.findByRole('navigation', { name: 'Main' })
    expect(within(navigation).getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page')
    await userEvent.click(within(navigation).getByRole('link', { name: 'Wardrobe' }))
    expect(await screen.findByRole('heading', { level: 1, name: 'My wardrobe' })).toBeInTheDocument()
  })

  it('is hidden on sub-pages, which show a back arrow instead', async () => {
    const { router } = renderAppAt('/wardrobe/add')
    await screen.findByRole('heading', { level: 1, name: 'Add your wardrobe' })
    expect(screen.queryByRole('navigation', { name: 'Main' })).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Back' }))
    expect(router.state.location.pathname).toBe('/wardrobe')
  })
})

describe('Home', () => {
  it('has the add clothes button and the paste-link bar', async () => {
    const { router } = renderAppAt('/home')
    await userEvent.click(await screen.findByRole('button', { name: 'Add clothes' }))
    expect(router.state.location.pathname).toBe('/wardrobe/add')
  })

  it('shows a plain-language error for an invalid link', async () => {
    renderAppAt('/home')
    await userEvent.type(await screen.findByLabelText('Product link'), 'rose top')
    await userEvent.click(screen.getByRole('button', { name: 'Try this link' }))
    expect(screen.getByRole('alert')).toHaveTextContent("That doesn't look like a link")
    expect(screen.getByLabelText('Product link')).toHaveAttribute('aria-invalid', 'true')
  })

  it('opens the Try-it page for a valid link', async () => {
    const { router } = renderAppAt('/home')
    await userEvent.type(await screen.findByLabelText('Product link'), 'https://www.myntra.com/tops/123')
    await userEvent.click(screen.getByRole('button', { name: 'Try this link' }))
    expect(router.state.location.pathname).toBe('/try/sample-preview')
  })
})

describe('Every PRD route', () => {
  const routeHeadings: ReadonlyArray<readonly [string, string]> = [
    ['/avatar/consent', 'Before we make your avatar'],
    ['/avatar/create', 'Before we make your avatar'],
    ['/avatar/basic', 'Make a basic avatar'],
    ['/home', 'Milan'],
    ['/try/sample-preview', 'Try it with my wardrobe'],
    ['/wardrobe', 'My wardrobe'],
    ['/wardrobe/add', 'Add your wardrobe'],
    ['/wardrobe/item/sample-item', 'Item'],
    ['/saved', 'Saved'],
    ['/saved/sample-look', 'Look'],
    ['/profile', 'Profile'],
    ['/profile/premium', 'Milan Premium'],
    ['/profile/demo', 'Demo personas'],
    ['/design-kit', 'Design kit'],
    ['/does-not-exist', 'Page not found'],
  ]

  it.each([
    ['/welcome', 'Milan'],
    ['/signup', 'Create your account'],
    ['/signup?mode=login', 'Welcome back'],
  ])('%s (signed out) renders with no automatic accessibility violations', async (path, heading) => {
    const { container } = renderAppAt(path, { isSignedIn: false })
    expect(await screen.findByRole('heading', { level: 1, name: heading })).toBeInTheDocument()
    expect(await findAccessibilityViolations(container)).toEqual([])
  })

  it.each(routeHeadings)('%s renders with no automatic accessibility violations', async (path, heading) => {
    const { container } = renderAppAt(path)
    expect(await screen.findByRole('heading', { level: 1, name: heading })).toBeInTheDocument()
    expect(await findAccessibilityViolations(container)).toEqual([])
  })
})
