// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { buildBasicAvatarPrompt, buildPhotoAvatarPrompt } from './avatarPrompt'

describe('avatar prompts', () => {
  it('describes every basic choice in plain words, with starter basics and full-body framing', () => {
    const prompt = buildBasicAvatarPrompt({
      bodyShape: 'pear',
      heightCm: 150,
      skinToneId: 'deep',
      faceAndHair: { hairStyle: 'bun', eyeShape: 'hooded', eyeColour: 'hazel', eyebrowStyle: 'high-arch' },
    })
    expect(prompt).toContain('photorealistic')
    expect(prompt).toContain('deep brown skin')
    expect(prompt).toContain('petite (about 150 cm)')
    expect(prompt).toContain('pear-shaped figure')
    expect(prompt).toContain('a neatly tied-up bun of dark hair')
    expect(prompt).toContain('hooded hazel eyes')
    expect(prompt).toContain('high-arched eyebrows')
    expect(prompt).toContain('white crew-neck t-shirt')
    expect(prompt).toContain('including the feet')
  })

  it('asks the photo avatar to keep the person exactly as she is', () => {
    const prompt = buildPhotoAvatarPrompt()
    expect(prompt).toContain('exact same woman')
    expect(prompt).toContain('do not slim, reshape or beautify')
  })
})
