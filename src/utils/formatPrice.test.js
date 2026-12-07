import { describe, it, expect } from 'vitest'
import { formatPrice } from './formatPrice'

describe('formatPrice', () => {
  it('formats whole numbers as dollars with cents', () => {
    expect(formatPrice(125)).toBe('$125.00')
  })

  it('adds thousands separators', () => {
    expect(formatPrice(1250)).toBe('$1,250.00')
  })

  it('formats zero', () => {
    expect(formatPrice(0)).toBe('$0.00')
  })
})
