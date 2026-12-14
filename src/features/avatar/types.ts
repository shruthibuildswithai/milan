import type { BodyShape, EyebrowStyle, EyeColour, EyeShape, FaceAndHairChoices, HairStyle, SkinToneId } from '../../../shared/avatarApi'

// The choice lists live in the shared app-server contract so both sides always agree.
export type { BodyShape, EyebrowStyle, EyeColour, EyeShape, HairStyle, SkinToneId }
export type FaceAndHair = FaceAndHairChoices
export type MeasurementUnit = 'cm' | 'in'

export interface SkinToneOption {
  readonly id: SkinToneId
  readonly label: string
  readonly hex: string
}

/** Always stored in centimetres; converted for display. */
export interface BodyMeasurements {
  readonly bustCm: number
  readonly waistCm: number
  readonly hipsCm: number
}

export interface AvatarProfile {
  readonly source: 'photo' | 'basic'
  readonly bodyShape: BodyShape
  readonly heightCm: number
  readonly skinToneId: SkinToneId
  /** Present when the user entered measurements instead of picking a shape. */
  readonly measurements?: BodyMeasurements
  /** Basic avatars only; photo avatars take these from the photo. */
  readonly faceAndHair?: FaceAndHair
  /**
   * Photo avatars only: a temporary on-device address for the user's own photo, shown as their
   * realistic avatar in the prototype. It never leaves the device and is released on log out.
   */
  readonly photoUrl?: string
  /** The realistic AI-generated avatar image (data URI), when AI avatars are switched on. */
  readonly imageDataUri?: string
  readonly createdAt: string
}

/** What the no-photo form collects. */
export type BasicAvatarInput = Omit<AvatarProfile, 'source' | 'createdAt' | 'photoUrl' | 'imageDataUri'>

export type AvatarGenerationResult =
  | { readonly isSuccess: true; readonly avatar: AvatarProfile }
  | {
      readonly isSuccess: false
      readonly message: string
      /** True when AI isn't set up or the server is off, so the app can offer to carry on without the AI picture. */
      readonly canContinueWithoutAi: boolean
    }
