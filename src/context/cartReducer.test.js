import { describe, it, expect } from 'vitest'
import { cartReducer, initialCartState, CART_ACTIONS } from './cartReducer'

const sneakers = {
  id: 'sneakers',
  name: 'Fall Limited Edition Sneakers',
  price: 125,
  thumbnail: 'thumbnail.jpg',
}

const addItem = (item, quantity) => ({
  type: CART_ACTIONS.ADD_ITEM,
  payload: { item, quantity },
})

describe('cartReducer', () => {
  it('adds a new item with the given quantity', () => {
    const state = cartReducer(initialCartState, addItem(sneakers, 3))

    expect(state.items).toEqual([{ ...sneakers, quantity: 3 }])
  })

  it('increases the quantity when the item is already in the cart', () => {
    const afterFirst = cartReducer(initialCartState, addItem(sneakers, 2))
    const afterSecond = cartReducer(afterFirst, addItem(sneakers, 3))

    expect(afterSecond.items).toHaveLength(1)
    expect(afterSecond.items[0].quantity).toBe(5)
  })

  it('removes an item by id', () => {
    const withItem = cartReducer(initialCartState, addItem(sneakers, 1))
    const state = cartReducer(withItem, {
      type: CART_ACTIONS.REMOVE_ITEM,
      payload: { id: sneakers.id },
    })

    expect(state.items).toEqual([])
  })

  it('does not mutate the previous state', () => {
    const before = cartReducer(initialCartState, addItem(sneakers, 1))
    const snapshot = structuredClone(before)

    cartReducer(before, addItem(sneakers, 2))

    expect(before).toEqual(snapshot)
  })

  it('throws on an unknown action', () => {
    expect(() => cartReducer(initialCartState, { type: 'nope' })).toThrow(
      'Unknown cart action',
    )
  })
})
