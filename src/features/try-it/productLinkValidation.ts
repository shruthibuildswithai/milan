export type ProductLinkValidationResult =
  | { readonly isValid: true; readonly url: URL }
  | { readonly isValid: false; readonly message: string }

/** PRD section 8: a pasted link must be a valid web address. Server re-validates in Phase B. */
export function validateProductLink(rawInput: string): ProductLinkValidationResult {
  const trimmedInput = rawInput.trim()
  if (trimmedInput === '') {
    return { isValid: false, message: 'Paste a product link to try it on.' }
  }
  let parsedUrl: URL
  try {
    parsedUrl = new URL(trimmedInput)
  } catch {
    return { isValid: false, message: "That doesn't look like a link. Copy the full address from the shopping app or site." }
  }
  const isWebAddress = parsedUrl.protocol === 'https:' || parsedUrl.protocol === 'http:'
  if (!isWebAddress || !parsedUrl.hostname.includes('.')) {
    return { isValid: false, message: "That doesn't look like a link. Copy the full address from the shopping app or site." }
  }
  return { isValid: true, url: parsedUrl }
}
