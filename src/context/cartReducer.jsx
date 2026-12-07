export const CART_ACTIONS = {
  ADD_ITEM: 'cart/addItem',
  REMOVE_ITEM: 'cart/removeItem',
}

export const initialCartState = {
  items: [],
}

export function cartReducer(state, action) {
  switch (action.type) {
    case CART_ACTIONS.ADD_ITEM: {
      const { item, quantity } = action.payload
      const existing = state.items.find((cartItem) => cartItem.id === item.id)

      if (existing) {
        return {
          ...state,
          items: state.items.map((cartItem) =>
            cartItem.id === item.id
              ? { ...cartItem, quantity: cartItem.quantity + quantity }
              : cartItem,
          ),
        }
      }

      return {
        ...state,
        items: [...state.items, { ...item, quantity }],
      }
    }

    case CART_ACTIONS.REMOVE_ITEM:
      return {
        ...state,
        items: state.items.filter(
          (cartItem) => cartItem.id !== action.payload.id,
        ),
      }

    default:
      throw new Error(`Unknown cart action: ${action.type}`)
  }
}
