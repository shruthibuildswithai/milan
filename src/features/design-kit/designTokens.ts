export interface ColourSwatch {
  readonly name: string
  readonly hex: string
  readonly usage: string
  readonly textClassName: string
  readonly swatchClassName: string
}

/** Proposed palette shown on the design kit page. Values mirror the tokens in index.css. */
export const colourSwatches: ReadonlyArray<ColourSwatch> = [
  { name: 'Plum 700', hex: '#6B2350', usage: 'Primary actions, brand', swatchClassName: 'bg-plum-700', textClassName: 'text-ivory-50' },
  { name: 'Marigold 400', hex: '#EAA63E', usage: 'Highlights, focus ring', swatchClassName: 'bg-marigold-400', textClassName: 'text-ink-900' },
  { name: 'Ivory 100', hex: '#FBF7F2', usage: 'App background', swatchClassName: 'bg-ivory-100 ring-1 ring-ivory-300', textClassName: 'text-ink-900' },
  { name: 'Ink 900', hex: '#24212B', usage: 'Main text', swatchClassName: 'bg-ink-900', textClassName: 'text-ivory-50' },
  { name: 'Success 700', hex: '#1E6B47', usage: 'Toasts, "Pairs with N pieces"', swatchClassName: 'bg-success-700', textClassName: 'text-white' },
  { name: 'Danger 700', hex: '#A3262A', usage: 'Errors and delete', swatchClassName: 'bg-danger-700', textClassName: 'text-white' },
]
