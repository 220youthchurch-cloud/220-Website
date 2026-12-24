import { describe, expect, it } from 'vitest'
import { arrangePhotos, getColumnWidths } from './collage'

// 'W' is a wide photo, 'T' a tall one.
const photos = (shapes) => [...shapes].map((shape, i) => ({ src: `/${i}.jpg`, wide: shape === 'W' }))
const heightOf = (column) => column.reduce((sum, photo) => sum + (photo.wide ? 2 / 3 : 3 / 2), 0)

describe('arrangePhotos', () => {
  it('places every photo once and remembers its position', () => {
    const placed = arrangePhotos(photos('WTTTTTWTW'), 3).flat()
    expect(placed.map((photo) => photo.index).sort()).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8])
    for (const photo of placed) expect(photo.src).toBe(`/${photo.index}.jpg`)
  })

  it('keeps the columns close in height', () => {
    const heights = arrangePhotos(photos('WTTTTTWTW'), 3).map(heightOf)
    expect(Math.max(...heights) - Math.min(...heights)).toBeLessThan(0.1)
  })

  it('starts with the first photo and reads downwards in order', () => {
    const columns = arrangePhotos(photos('WWWTWWW'), 3)
    expect(columns[0][0].index).toBe(0)
    for (const column of columns) {
      const order = column.map((photo) => photo.index)
      expect(order).toEqual([...order].sort((a, b) => a - b))
    }
  })

  it('sets column widths that make every column equally tall', () => {
    for (const shapes of ['TTTTTTT', 'TTTTTTTT', 'WWWTWWW', 'WT', 'WTTTTTWTW']) {
      const columns = arrangePhotos(photos(shapes), 3)
      const widths = getColumnWidths(columns)
      const heights = columns.map((column, i) => heightOf(column) * widths[i])
      for (const height of heights) expect(height).toBeCloseTo(heights[0])
      expect(widths.reduce((sum, width) => sum + width)).toBeCloseTo(100)
    }
  })

  it('never leaves an empty column', () => {
    expect(arrangePhotos(photos('T'), 3)).toHaveLength(1)
  })
})
