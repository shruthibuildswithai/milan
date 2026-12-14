import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Button } from './Button'
import { ErrorState } from './StateMessage'
import { VerdictBadge } from './VerdictBadge'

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

describe('VerdictBadge', () => {
  it('shows a Buy verdict with score and outfit count', () => {
    render(<VerdictBadge decision="buy" score={82} outfitsUnlocked={6} reason="Works with your denim." />)
    expect(screen.getByRole('region', { name: 'Verdict: Buy it' })).toBeInTheDocument()
    expect(screen.getByText('Unlocks 6 new outfits')).toBeInTheDocument()
    expect(screen.getByRole('meter', { name: 'Wardrobe fit score' })).toHaveAttribute('aria-valuenow', '82')
  })

  it('shows an honest Skip verdict and clamps out-of-range scores', () => {
    render(<VerdictBadge decision="skip" score={-10} outfitsUnlocked={0} reason="Clashes with most of your wardrobe." />)
    expect(screen.getByRole('region', { name: 'Verdict: Skip it' })).toBeInTheDocument()
    expect(screen.getByText('Unlocks 0 new outfits')).toBeInTheDocument()
    expect(screen.getByRole('meter')).toHaveAttribute('aria-valuenow', '0')
  })

  it('uses singular wording for one outfit', () => {
    render(<VerdictBadge decision="buy" score={60} outfitsUnlocked={1} reason="Pairs with your black jeans." />)
    expect(screen.getByText('Unlocks 1 new outfit')).toBeInTheDocument()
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
