export type BodyShape = 'rectangle' | 'pear' | 'hourglass' | 'apple' | 'inverted-triangle'

export interface SkinToneOption {
  readonly id: string
  readonly label: string
  readonly hex: string
}

export interface OutfitColours {
  readonly top: string
  readonly bottom: string
  readonly shoes: string
}

export interface AvatarProfile {
  readonly source: 'photo' | 'basic'
  readonly bodyShape: BodyShape
  readonly heightCm: number
  readonly skinToneId: string
  readonly createdAt: string
}
