import styles from './CartPanel.module.scss'
import CartItem from '@/components/CartItem/CartItem'
import { useCart } from '@/context/useCart.js'

function CartPanel() {
  const { items, removeItem } = useCart()

  return (
    <section
      id="cart-panel"
      className={styles.panel}
      aria-labelledby="cart-title"
    >
      <h2 id="cart-title" className={styles.title}>
        Cart
      </h2>

      <div className={styles.body}>
        {items.length === 0 ? (
          <p className={styles.empty}>Your cart is empty.</p>
        ) : (
          <>
            <ul className={styles.list}>
              {items.map((item) => (
                <CartItem key={item.id} item={item} onRemove={removeItem} />
              ))}
            </ul>

            <button type="button" className={styles.checkout}>
              Checkout
            </button>
          </>
        )}
      </div>
    </section>
  )
}

export default CartPanel
