import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { findAccessibilityViolations } from '../../test/axe'
import { renderAppAt } from '../../test/renderWithRouter'
import { configureMockAvatarServiceForTests, MAXIMUM_PHOTO_BYTES } from './mockAvatarService'

const portrait = { width: 1000, height: 2000 }
const landscape = { width: 2000, height: 1200 }
let nextImageDimensions = portrait

beforeEach(() => {
  nextImageDimensions = portrait
  configureMockAvatarServiceForTests({ imageDimensionReader: () => Promise.resolve(nextImageDimensions), latencyMs: 0 })
})

function photoFile(name: string, type = 'image/jpeg', sizeBytes = 1024): File {
  const file = new File(['x'], name, { type })
  Object.defineProperty(file, 'size', { value: sizeBytes })
  return file
}

async function agreeToConsent() {
  await userEvent.click(await screen.findByLabelText('I agree that Milan can use my photo to create my avatar.'))
  await userEvent.click(screen.getByRole('button', { name: 'Agree and continue' }))
  await screen.findByRole('heading', { level: 1, name: 'Create your avatar' })
}

async function uploadPhoto(file: File) {
  await userEvent.upload(screen.getByTestId('upload-photo-input'), file)
}

describe('Avatar consent', () => {
  it('requires the box to be ticked before continuing', async () => {
    const { router } = renderAppAt('/avatar/consent')
    await userEvent.click(await screen.findByRole('button', { name: 'Agree and continue' }))
    expect(screen.getByRole('alert')).toHaveTextContent('Tick the box to continue')
    expect(router.state.location.pathname).toBe('/avatar/consent')
  })

  it('cannot be skipped by opening the upload page directly', async () => {
    const { router } = renderAppAt('/avatar/create')
    await screen.findByRole('heading', { level: 1, name: 'Before we make your avatar' })
    expect(router.state.location.pathname).toBe('/avatar/consent')
  })

  it('offers the no-photo path', async () => {
    const { router } = renderAppAt('/avatar/consent')
    await userEvent.click(await screen.findByRole('button', { name: "I'd rather not upload a photo" }))
    expect(router.state.location.pathname).toBe('/avatar/basic')
  })
})

describe('Avatar from a photo', () => {
  it('shows tips, creates the avatar, and Looks good goes Home with the avatar in starter basics', async () => {
    const { router, container } = renderAppAt('/avatar/consent')
    await agreeToConsent()
    expect(screen.getByText('Use a plain background')).toBeInTheDocument()
    expect(await findAccessibilityViolations(container)).toEqual([])

    await uploadPhoto(photoFile('me.jpg'))
    expect(await screen.findByRole('heading', { name: "Here's your avatar" })).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Looks good' }))

    expect(await screen.findByRole('img', { name: /Your avatar wearing starter basics/ })).toBeInTheDocument()
    expect(screen.getByText('Starter')).toBeInTheDocument()
    expect(router.state.location.pathname).toBe('/home')
  })

  it.each([
    ['a landscape photo', 'me.jpg', landscape, "We can't see your full body"],
    ['a dark photo', 'dark-room.jpg', portrait, 'This photo is too dark'],
    ['a group photo', 'group.jpg', portrait, 'We can see more than one person'],
  ])('explains %s and offers Retake', async (_case, fileName, dimensions, title) => {
    nextImageDimensions = dimensions
    renderAppAt('/avatar/consent')
    await agreeToConsent()
    await uploadPhoto(photoFile(fileName))
    expect(await screen.findByRole('alert')).toHaveTextContent(title)
    await userEvent.click(screen.getByRole('button', { name: 'Retake' }))
    expect(screen.getByRole('button', { name: 'Upload photo' })).toBeInTheDocument()
  })

  it('rejects files that are not photos or are too large', async () => {
    renderAppAt('/avatar/consent')
    await agreeToConsent()
    await userEvent.upload(screen.getByTestId('upload-photo-input'), photoFile('huge.jpg', 'image/jpeg', MAXIMUM_PHOTO_BYTES + 1))
    expect(await screen.findByRole('alert')).toHaveTextContent('That photo is too large')
  })

  it('offers Retry or a basic avatar when generation fails', async () => {
    const { router } = renderAppAt('/avatar/consent')
    await agreeToConsent()
    await uploadPhoto(photoFile('fail.jpg'))
    const alert = await screen.findByRole('alert')
    expect(alert).toHaveTextContent("We couldn't create your avatar this time.")
    expect(screen.getByRole('button', { name: 'Retry' })).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Make a basic avatar' }))
    expect(router.state.location.pathname).toBe('/avatar/basic')
  })

  it('Retake from the preview goes back to choosing a photo', async () => {
    renderAppAt('/avatar/consent')
    await agreeToConsent()
    await uploadPhoto(photoFile('me.jpg'))
    await userEvent.click(await screen.findByRole('button', { name: 'Retake' }))
    expect(screen.getByRole('button', { name: 'Take photo' })).toBeInTheDocument()
  })
})

describe('Basic avatar', () => {
  it('updates the preview as options change and saves to Home', async () => {
    const { router, container } = renderAppAt('/avatar/basic')
    expect(await screen.findByRole('img', { name: /Hourglass shape, 160 cm, medium skin tone/ })).toBeInTheDocument()
    expect(await findAccessibilityViolations(container)).toEqual([])

    await userEvent.click(screen.getByRole('radio', { name: /Pear/ }))
    const skinTones = screen.getByRole('group', { name: 'Skin tone' })
    await userEvent.click(within(skinTones).getByRole('radio', { name: 'Deep' }))
    expect(screen.getByRole('img', { name: /Pear shape, 160 cm, deep skin tone/ })).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Create my avatar' }))
    expect(await screen.findByRole('img', { name: /Your avatar wearing starter basics/ })).toBeInTheDocument()
    expect(router.state.location.pathname).toBe('/home')
  })
})

describe('Home without an avatar', () => {
  it('invites the user to create one', async () => {
    const { router } = renderAppAt('/home')
    await userEvent.click(await screen.findByRole('link', { name: 'Create your avatar' }))
    expect(router.state.location.pathname).toBe('/avatar/consent')
  })
})
