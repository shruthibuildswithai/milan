import { describe, expect, it } from 'vitest'
import { bodyShapeFromMeasurements, validateMeasurement } from './bodyMeasurements'

describe('bodyShapeFromMeasurements', () => {
  it.each([
    [{ bustCm: 91, waistCm: 66, hipsCm: 94 }, 'hourglass'],
    [{ bustCm: 86, waistCm: 72, hipsCm: 102 }, 'pear'],
    [{ bustCm: 104, waistCm: 76, hipsCm: 92 }, 'inverted-triangle'],
    [{ bustCm: 100, waistCm: 96, hipsCm: 100 }, 'apple'],
    [{ bustCm: 88, waistCm: 74, hipsCm: 90 }, 'rectangle'],
  ] as const)('%j is %s', (measurements, expectedShape) => {
    expect(bodyShapeFromMeasurements(measurements)).toBe(expectedShape)
  })
})

describe('validateMeasurement', () => {
  it('accepts plausible values in either unit', () => {
    expect(validateMeasurement('waistCm', '70', 'cm')).toBeNull()
    expect(validateMeasurement('waistCm', '28', 'in')).toBeNull()
  })

  it('catches inches typed as centimetres', () => {
    expect(validateMeasurement('hipsCm', '38', 'cm')).toBe('Hips is usually between 60 and 170 cm. Check the number and unit.')
  })
})
