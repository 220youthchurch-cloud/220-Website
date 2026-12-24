import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { getActiveRoles, getRolePhotos } from './roles'

// Reads the size from a JPEG's header.
const jpegSize = (path) => {
  const bytes = readFileSync(new URL(`../../public${path}`, import.meta.url))
  for (let at = 2; at < bytes.length; at += 2 + bytes.readUInt16BE(at + 2)) {
    const marker = bytes[at + 1]
    if (marker >= 0xc0 && marker <= 0xc3) return { height: bytes.readUInt16BE(at + 5), width: bytes.readUInt16BE(at + 7) }
  }
  throw new Error(`${path} is not a JPEG`)
}

describe('role photos', () => {
  it('gives each photo its full path and shape', () => {
    const role = { imagesPath: '/teams/av', gallery: ['a.jpg', 'b.jpg'], wide: ['b.jpg'] }
    expect(getRolePhotos(role)).toEqual([
      { src: '/teams/av/a.jpg', wide: false },
      { src: '/teams/av/b.jpg', wide: true },
    ])
  })

  it('falls back to the header photo when a role has no gallery', () => {
    expect(getRolePhotos({ imagesPath: '/teams/av', gallery: [] })).toEqual([{ src: '/teams/av/header.jpg', wide: false }])
  })

  it('finds every photo on disk, with the landscape ones listed as wide', () => {
    for (const role of getActiveRoles()) {
      for (const photo of getRolePhotos(role)) {
        const { width, height } = jpegSize(photo.src)
        expect(photo.wide, photo.src).toBe(width > height)
      }
    }
  })
})
