import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import CartProvider from '@/context/CartProvider'
import CartMenu from '@/components/CartMenu/CartMenu'
import ProductInfo from '@/components/ProductInfo/ProductInfo'

function renderPage() {
  return render(
    <CartProvider>
      <CartMenu />
      <ProductInfo />
    </CartProvider>,
  )
}

async function addToCart(user, quantity) {
  const plus = screen.getByRole('button', { name: 'Increase quantity' })

  for (let i = 0; i < quantity; i += 1) {
    await user.click(plus)
  }

  await user.click(screen.getByRole('button', { name: /add to cart/i }))
}

describe('cart flow', () => {
  it('keeps "Add to cart" disabled until a quantity is chosen', () => {
    renderPage()

    expect(screen.getByRole('button', { name: /add to cart/i })).toBeDisabled()
  })

  it('adds the chosen quantity and shows it on the cart button', async () => {
    const user = userEvent.setup()
    renderPage()

    await addToCart(user, 3)

    expect(
      screen.getByRole('button', { name: 'Cart, 3 items' }),
    ).toBeInTheDocument()
  })

  it('resets the counter after adding to the cart', async () => {
    const user = userEvent.setup()
    renderPage()

    await addToCart(user, 2)

    expect(screen.getByRole('button', { name: /add to cart/i })).toBeDisabled()
  })

  it('shows the item with its total in the cart panel', async () => {
    const user = userEvent.setup()
    renderPage()

    await addToCart(user, 2)
    await user.click(screen.getByRole('button', { name: 'Cart, 2 items' }))

    const panel = screen.getByRole('region', { name: 'Cart' })
    expect(
      within(panel).getByText('Fall Limited Edition Sneakers'),
    ).toBeInTheDocument()
    expect(within(panel).getByText('$250.00')).toBeInTheDocument()
  })

  it('removes an item from the cart', async () => {
    const user = userEvent.setup()
    renderPage()

    await addToCart(user, 1)
    await user.click(screen.getByRole('button', { name: 'Cart, 1 items' }))

    const panel = screen.getByRole('region', { name: 'Cart' })
    await user.click(within(panel).getByRole('button', { name: /remove/i }))

    expect(within(panel).getByText('Your cart is empty.')).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Cart, 0 items' }),
    ).toBeInTheDocument()
  })
})
