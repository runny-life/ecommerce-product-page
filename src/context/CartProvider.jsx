import { useReducer } from 'react'
import { CartContext } from './CartContext'
import { cartReducer, initialCartState, CART_ACTIONS } from './cartReducer'

export default function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialCartState)

  const addItem = (item, quantity) => {
    dispatch({ type: CART_ACTIONS.ADD_ITEM, payload: { item, quantity } })
  }

  const removeItem = (id) => {
    dispatch({ type: CART_ACTIONS.REMOVE_ITEM, payload: { id } })
  }

  const totalQuantity = state.items.reduce(
    (sum, item) => sum + item.quantity,
    0,
  )

  const value = {
    items: state.items,
    totalQuantity,
    addItem,
    removeItem,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
