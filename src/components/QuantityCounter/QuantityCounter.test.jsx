import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import QuantityCounter from './QuantityCounter'

describe('QuantityCounter', () => {
  it('shows the current value', () => {
    render(<QuantityCounter value={3} onChange={() => {}} />)

    expect(screen.getByText('3')).toBeInTheDocument()
  })

  it('calls onChange with value + 1 when the plus button is clicked', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<QuantityCounter value={2} onChange={onChange} />)

    await user.click(screen.getByRole('button', { name: 'Increase quantity' }))

    expect(onChange).toHaveBeenCalledWith(3)
  })

  it('calls onChange with value - 1 when the minus button is clicked', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<QuantityCounter value={2} onChange={onChange} />)

    await user.click(screen.getByRole('button', { name: 'Decrease quantity' }))

    expect(onChange).toHaveBeenCalledWith(1)
  })

  it('disables the minus button at the minimum value', () => {
    render(<QuantityCounter value={0} onChange={() => {}} />)

    expect(
      screen.getByRole('button', { name: 'Decrease quantity' }),
    ).toBeDisabled()
  })
})
