import { useState } from 'react'
import styles from './CartMenu.module.scss'
import CartPanel from '@/components/CartPanel/CartPanel'
import cartIcon from '@/assets/images/icon-cart.svg'
import { useCart } from '@/context/useCart.js'

function CartMenu() {
  const { totalQuantity } = useCart()
  const [isOpen, setIsOpen] = useState(false)

  const toggle = () => setIsOpen((open) => !open)

  return (
    <>
      <button
        type="button"
        className={styles.button}
        onClick={toggle}
        aria-label={`Cart, ${totalQuantity} items`}
        aria-expanded={isOpen}
        aria-controls="cart-panel"
      >
        <img src={cartIcon} alt="" />
        {totalQuantity > 0 && (
          <span className={styles.badge} aria-hidden="true">
            {totalQuantity}
          </span>
        )}
      </button>

      {isOpen && <CartPanel />}
    </>
  )
}

export default CartMenu
