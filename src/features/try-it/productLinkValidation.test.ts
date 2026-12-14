import { describe, expect, it } from 'vitest'
import { validateProductLink } from './productLinkValidation'

describe('validateProductLink', () => {
  it.each([
    'https://www.myntra.com/tops/rose-wrap-top/123',
    '  https://www.ajio.com/p/456  ',
    'http://shop.example.in/item',
  ])('accepts %s', (input) => {
    expect(validateProductLink(input).isValid).toBe(true)
  })

  it.each([
    ['', 'Paste a product link to try it on.'],
    ['rose wrap top', "That doesn't look like a link. Copy the full address from the shopping app or site."],
    ['ftp://files.example.com/a', "That doesn't look like a link. Copy the full address from the shopping app or site."],
    ['https://localhost/a', "That doesn't look like a link. Copy the full address from the shopping app or site."],
  ])('rejects %j with a plain-language message', (input, message) => {
    const result = validateProductLink(input)
    expect(result.isValid).toBe(false)
    if (!result.isValid) expect(result.message).toBe(message)
  })
})
