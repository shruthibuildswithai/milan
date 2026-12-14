import { findSkinTone, MAXIMUM_HEIGHT_CM, MINIMUM_HEIGHT_CM } from '../avatarOptions'
import type { BodyShape, OutfitColours } from '../types'

interface BodyProportions {
  readonly shoulderHalfWidth: number
  readonly waistHalfWidth: number
  readonly hipHalfWidth: number
}

const proportionsByShape: Record<BodyShape, BodyProportions> = {
  rectangle: { shoulderHalfWidth: 38, waistHalfWidth: 33, hipHalfWidth: 38 },
  pear: { shoulderHalfWidth: 34, waistHalfWidth: 28, hipHalfWidth: 47 },
  hourglass: { shoulderHalfWidth: 40, waistHalfWidth: 26, hipHalfWidth: 43 },
  apple: { shoulderHalfWidth: 39, waistHalfWidth: 40, hipHalfWidth: 40 },
  'inverted-triangle': { shoulderHalfWidth: 46, waistHalfWidth: 30, hipHalfWidth: 34 },
}

export interface AvatarFigureProps {
  readonly bodyShape: BodyShape
  readonly heightCm: number
  readonly skinToneId: string
  readonly outfit: OutfitColours
  /** Spoken description, e.g. "Your avatar wearing white tee, blue jeans and white sneakers". */
  readonly accessibleLabel: string
  readonly className?: string
}

const CENTRE_X = 100
const FLOOR_Y = 452
const HAIR_COLOUR = '#2B1D18'
const OUTLINE_COLOUR = 'rgb(36 33 43 / 0.18)'

/** Stylised avatar used until the real AI avatar exists (Phase B). Proportions follow body shape and height. */
export function AvatarFigure({ bodyShape, heightCm, skinToneId, outfit, accessibleLabel, className }: AvatarFigureProps) {
  const { shoulderHalfWidth: shoulder, waistHalfWidth: waist, hipHalfWidth: hip } = proportionsByShape[bodyShape]
  const skin = findSkinTone(skinToneId).hex
  const clampedHeight = Math.min(MAXIMUM_HEIGHT_CM, Math.max(MINIMUM_HEIGHT_CM, heightCm))
  const scale = 0.88 + ((clampedHeight - MINIMUM_HEIGHT_CM) / (MAXIMUM_HEIGHT_CM - MINIMUM_HEIGHT_CM)) * 0.17
  const left = (offset: number) => CENTRE_X - offset
  const right = (offset: number) => CENTRE_X + offset
  const leftLegCentre = (left(hip - 6) + 96) / 2
  const rightLegCentre = (right(hip - 6) + 104) / 2

  return (
    <svg role="img" aria-label={accessibleLabel} viewBox="0 -24 200 500" className={className} preserveAspectRatio="xMidYMax meet">
      <ellipse cx={CENTRE_X} cy={FLOOR_Y + 8} rx="62" ry="7" fill="rgb(36 33 43 / 0.08)" />
      <g transform={`translate(${CENTRE_X} ${FLOOR_Y}) scale(${scale.toFixed(3)}) translate(${-CENTRE_X} ${-FLOOR_Y})`}>
        {/* Hair behind the head and shoulders */}
        <path d={`M70 60 Q68 18 100 16 Q132 18 130 60 L134 132 Q100 142 66 132 Z`} fill={HAIR_COLOUR} />
        {/* Arms */}
        <line x1={left(shoulder - 4)} y1="112" x2={left(shoulder + 8)} y2="262" stroke={skin} strokeWidth="14" strokeLinecap="round" />
        <line x1={right(shoulder - 4)} y1="112" x2={right(shoulder + 8)} y2="262" stroke={skin} strokeWidth="14" strokeLinecap="round" />
        {/* Neck and head */}
        <rect x="92" y="84" width="16" height="24" rx="6" fill={skin} />
        <ellipse cx={CENTRE_X} cy="58" rx="25" ry="30" fill={skin} />
        <path d="M75 52 Q78 24 100 24 Q122 24 125 52 Q112 36 100 40 Q88 36 75 52 Z" fill={HAIR_COLOUR} />
        {/* Legs (skin shows at the ankles) */}
        <rect x={leftLegCentre - 6} y="420" width="12" height="20" fill={skin} />
        <rect x={rightLegCentre - 6} y="420" width="12" height="20" fill={skin} />
        {/* Bottoms */}
        <path
          d={`M${left(waist + 2)} 210 L${right(waist + 2)} 210 L${right(hip)} 254 L${right(hip - 6)} 426 L104 426 L100 276 L96 426 L${left(hip - 6)} 426 L${left(hip)} 254 Z`}
          fill={outfit.bottom}
          stroke={OUTLINE_COLOUR}
          strokeWidth="1"
        />
        {/* Top with short sleeves */}
        <line x1={left(shoulder - 4)} y1="112" x2={left(shoulder + 3)} y2="150" stroke={outfit.top} strokeWidth="22" strokeLinecap="round" />
        <line x1={right(shoulder - 4)} y1="112" x2={right(shoulder + 3)} y2="150" stroke={outfit.top} strokeWidth="22" strokeLinecap="round" />
        <path
          d={`M${left(shoulder)} 108 Q100 96 ${right(shoulder)} 108 L${right(waist + 4)} 218 Q100 224 ${left(waist + 4)} 218 Z`}
          fill={outfit.top}
          stroke={OUTLINE_COLOUR}
          strokeWidth="1"
        />
        <path d="M90 100 Q100 112 110 100" fill="none" stroke={OUTLINE_COLOUR} strokeWidth="1.5" />
        {/* Shoes */}
        <ellipse cx={leftLegCentre - 4} cy="444" rx="15" ry="9" fill={outfit.shoes} stroke={OUTLINE_COLOUR} strokeWidth="1" />
        <ellipse cx={rightLegCentre + 4} cy="444" rx="15" ry="9" fill={outfit.shoes} stroke={OUTLINE_COLOUR} strokeWidth="1" />
      </g>
    </svg>
  )
}
