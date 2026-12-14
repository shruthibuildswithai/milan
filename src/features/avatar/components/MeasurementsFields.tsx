import { TextField } from '../../../design-system/components'
import { bodyShapeOptions, labelFor } from '../avatarOptions'
import { bodyShapeFromMeasurements, measurementRangesCm, toCentimetres, validateMeasurement, type MeasurementField } from '../bodyMeasurements'
import type { MeasurementUnit } from '../types'

export type MeasurementInputs = Record<MeasurementField, string>
export type MeasurementErrors = Record<MeasurementField, string | null>

export interface MeasurementsFieldsProps {
  readonly unit: MeasurementUnit
  readonly onUnitChange: (unit: MeasurementUnit) => void
  readonly values: MeasurementInputs
  readonly errors: MeasurementErrors
  readonly onValueChange: (field: MeasurementField, value: string) => void
}

const measurementFields: ReadonlyArray<{ readonly field: MeasurementField; readonly hint: string }> = [
  { field: 'bustCm', hint: 'Around the fullest part of your chest' },
  { field: 'waistCm', hint: 'Around the narrowest part of your waist' },
  { field: 'hipsCm', hint: 'Around the fullest part of your hips' },
]

const unitOptions: ReadonlyArray<{ readonly value: MeasurementUnit; readonly label: string }> = [
  { value: 'cm', label: 'cm' },
  { value: 'in', label: 'inches' },
]

/** Bust, waist and hips in cm or inches. Shows the body shape they work out to. */
export function MeasurementsFields({ unit, onUnitChange, values, errors, onValueChange }: MeasurementsFieldsProps) {
  const numbers = measurementFields.map(({ field }) => Number(values[field]))
  const allEntered = measurementFields.every(({ field }) => validateMeasurement(field, values[field], unit) === null)
  const [bust = 0, waist = 0, hips = 0] = numbers
  const derivedShape = allEntered
    ? bodyShapeFromMeasurements({ bustCm: toCentimetres(bust, unit), waistCm: toCentimetres(waist, unit), hipsCm: toCentimetres(hips, unit) })
    : null

  return (
    <div className="space-y-4">
      <div role="group" aria-label="Measurement unit" className="inline-grid grid-cols-2 gap-1 rounded-full bg-ivory-200 p-1">
        {unitOptions.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={unit === option.value}
            onClick={() => onUnitChange(option.value)}
            className={`min-h-10 rounded-full px-5 text-sm font-semibold ${unit === option.value ? 'bg-ivory-50 text-plum-700 shadow-[var(--shadow-card)]' : 'text-ink-700'}`}
          >
            {option.label}
          </button>
        ))}
      </div>
      {measurementFields.map(({ field, hint }) => (
        <TextField
          key={field}
          label={`${measurementRangesCm[field].label} (${unit})`}
          hint={hint}
          inputMode="decimal"
          value={values[field]}
          onChange={(event) => onValueChange(field, event.target.value)}
          errorMessage={errors[field]}
        />
      ))}
      <p aria-live="polite" className="text-sm text-ink-700">
        {derivedShape !== null ? (
          <>
            Your body shape: <span className="font-semibold text-plum-700">{labelFor(bodyShapeOptions, derivedShape)}</span>
          </>
        ) : (
          'Enter all three to see your body shape.'
        )}
      </p>
    </div>
  )
}
