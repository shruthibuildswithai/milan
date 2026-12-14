export type BodyShape = 'rectangle' | 'pear' | 'hourglass' | 'apple' | 'inverted-triangle'
export type HairStyle = 'long-straight' | 'long-wavy' | 'curly' | 'shoulder-length' | 'bob' | 'pixie' | 'bun' | 'braid'
export type EyeShape = 'almond' | 'round' | 'hooded' | 'monolid' | 'upturned' | 'downturned'
export type EyeColour = 'dark-brown' | 'brown' | 'hazel' | 'green' | 'grey' | 'blue'
export type EyebrowStyle = 'soft-arch' | 'high-arch' | 'straight' | 'rounded' | 'thick' | 'thin'
export type MeasurementUnit = 'cm' | 'in'

export interface SkinToneOption {
  readonly id: string
  readonly label: string
  readonly hex: string
}

/** Always stored in centimetres; converted for display. */
export interface BodyMeasurements {
  readonly bustCm: number
  readonly waistCm: number
  readonly hipsCm: number
}

export interface FaceAndHair {
  readonly hairStyle: HairStyle
  readonly eyeShape: EyeShape
  readonly eyeColour: EyeColour
  readonly eyebrowStyle: EyebrowStyle
}

export interface AvatarProfile {
  readonly source: 'photo' | 'basic'
  readonly bodyShape: BodyShape
  readonly heightCm: number
  readonly skinToneId: string
  /** Present when the user entered measurements instead of picking a shape. */
  readonly measurements?: BodyMeasurements
  /** Basic avatars only; photo avatars take these from the photo. */
  readonly faceAndHair?: FaceAndHair
  /**
   * Photo avatars only: a temporary on-device address for the user's own photo, shown as their
   * realistic avatar in the prototype. It never leaves the device and is released on log out.
   */
  readonly photoUrl?: string
  readonly createdAt: string
}
