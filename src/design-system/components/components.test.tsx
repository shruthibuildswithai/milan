import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Button } from './Button'
import { ErrorState } from './StateMessage'
import { MilanLogo } from './MilanLogo'

describe('Button', () => {
  it('shows the loading label and blocks clicks while loading', async () => {
    const handleClick = vi.fn()
    render(<Button isLoading loadingLabel="Checking your wardrobe" onClick={handleClick}>Try it</Button>)
    const button = screen.getByRole('button', { name: 'Checking your wardrobe' })
    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('aria-busy', 'true')
    await userEvent.click(button)
    expect(handleClick).not.toHaveBeenCalled()
  })
})

describe('MilanLogo', () => {
  it('is read aloud as Milan', () => {
    render(<MilanLogo />)
    expect(screen.getByRole('img', { name: 'Milan' })).toBeInTheDocument()
  })
})

describe('ErrorState', () => {
  it('is announced as an alert and offers retry', async () => {
    const handleRetry = vi.fn()
    render(<ErrorState description="We couldn't reach the server." onRetry={handleRetry} />)
    expect(screen.getByRole('alert')).toHaveTextContent("We couldn't reach the server.")
    await userEvent.click(screen.getByRole('button', { name: 'Try again' }))
    expect(handleRetry).toHaveBeenCalledOnce()
  })
})
