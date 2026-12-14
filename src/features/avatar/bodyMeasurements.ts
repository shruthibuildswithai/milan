import type { BodyMeasurements, BodyShape, MeasurementUnit } from './types'

export const CENTIMETRES_PER_INCH = 2.54

/** Plausible adult ranges in centimetres, used for friendly validation. */
export const measurementRangesCm: Record<keyof BodyMeasurements, { readonly min: number; readonly max: number; readonly label: string }> = {
  bustCm: { min: 60, max: 160, label: 'Bust' },
  waistCm: { min: 45, max: 150, label: 'Waist' },
  hipsCm: { min: 60, max: 170, label: 'Hips' },
}

export function toCentimetres(value: number, unit: MeasurementUnit): number {
  return unit === 'in' ? value * CENTIMETRES_PER_INCH : value
}

export function fromCentimetres(valueCm: number, unit: MeasurementUnit): number {
  return unit === 'in' ? valueCm / CENTIMETRES_PER_INCH : valueCm
}

export type MeasurementField = keyof BodyMeasurements

export function validateMeasurement(field: MeasurementField, rawValue: string, unit: MeasurementUnit): string | null {
  const { min, max, label } = measurementRangesCm[field]
  if (rawValue.trim() === '') return `Enter your ${label.toLowerCase()} measurement.`
  const value = Number(rawValue)
  if (!Number.isFinite(value)) return 'Enter a number.'
  const valueCm = toCentimetres(value, unit)
  if (valueCm < min || valueCm > max) {
    const shownMin = Math.round(fromCentimetres(min, unit))
    const shownMax = Math.round(fromCentimetres(max, unit))
    return `${label} is usually between ${shownMin} and ${shownMax} ${unit}. Check the number and unit.`
  }
  return null
}

const SHAPE_DIFFERENCE_CM = 5

/** Works out a body shape from bust, waist and hips using common styling rules. */
export function bodyShapeFromMeasurements({ bustCm, waistCm, hipsCm }: BodyMeasurements): BodyShape {
  const widest = Math.max(bustCm, hipsCm)
  if (waistCm / widest >= 0.9) return 'apple'
  if (hipsCm - bustCm > SHAPE_DIFFERENCE_CM) return 'pear'
  if (bustCm - hipsCm > SHAPE_DIFFERENCE_CM) return 'inverted-triangle'
  if (waistCm <= 0.75 * widest) return 'hourglass'
  return 'rectangle'
}
