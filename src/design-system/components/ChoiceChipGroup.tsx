import { classNames } from '../../lib/classNames'

export interface ChoiceChip<Value extends string> {
  readonly value: Value
  readonly label: string
  /** Optional colour dot shown before the label (e.g. eye colour). */
  readonly swatchHex?: string
}

export interface ChoiceChipGroupProps<Value extends string> {
  readonly legend: string
  readonly name: string
  readonly options: ReadonlyArray<ChoiceChip<Value>>
  readonly selectedValue: Value
  readonly onChange: (value: Value) => void
}

/** Single-choice group shown as tappable chips. Built on native radios for keyboard and screen readers. */
export function ChoiceChipGroup<Value extends string>({ legend, name, options, selectedValue, onChange }: ChoiceChipGroupProps<Value>) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold text-ink-900">{legend}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((option) => {
          const isSelected = option.value === selectedValue
          return (
            <label key={option.value} className="cursor-pointer">
              <input
                type="radio"
                name={name}
                value={option.value}
                checked={isSelected}
                onChange={() => onChange(option.value)}
                className="peer sr-only"
              />
              <span
                className={classNames(
                  'inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-medium ring-1 transition-colors',
                  'peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-marigold-400',
                  isSelected ? 'bg-plum-700 text-ivory-50 ring-plum-700' : 'bg-ivory-50 text-ink-900 ring-ivory-300',
                )}
              >
                {option.swatchHex !== undefined && (
                  <span aria-hidden="true" className="size-4 rounded-full ring-1 ring-white/60" style={{ backgroundColor: option.swatchHex }} />
                )}
                {option.label}
              </span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
