import { useEffect, useRef, useState } from 'react'
import styles from './CartMenu.module.scss'
import CartPanel from '@/components/CartPanel/CartPanel'
import cartIcon from '@/assets/images/icon-cart.svg'
import { useCart } from '@/context/useCart.js'

function CartMenu() {
  const { totalQuantity } = useCart()
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef(null)
  const buttonRef = useRef(null)

  const toggle = () => setIsOpen((open) => !open)

  useEffect(() => {
    if (!isOpen) return

    const handlePointerDown = (event) => {
      if (!menuRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
        buttonRef.current.focus()
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  return (
    <div ref={menuRef}>
      <button
        ref={buttonRef}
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
    </div>
  )
}

export default CartMenu
