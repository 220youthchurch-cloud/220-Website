// Height of a photo's tile for each unit of column width (3:2 or 2:3).
const heightOf = (photo) => (photo.wide ? 2 / 3 : 3 / 2)

// Splits photos into columns of similar height. Placing the tallest first gives
// the most even result; each column then goes back to its original order.
export const arrangePhotos = (photos, columnCount) => {
  const columns = Array.from({ length: Math.min(columnCount, photos.length) }, () => ({ height: 0, photos: [] }))

  photos
    .map((photo, index) => ({ ...photo, index }))
    .sort((a, b) => heightOf(b) - heightOf(a))
    .forEach((photo) => {
      const shortest = columns.reduce((a, b) => (b.height < a.height ? b : a))
      shortest.photos.push(photo)
      shortest.height += heightOf(photo)
    })

  return columns
    .map((column) => column.photos.sort((a, b) => a.index - b.index))
    .sort((a, b) => a[0].index - b[0].index)
}

// Each column's share of the width, in percent. Columns with more photos get less,
// so they all end up equally tall without cropping anything.
export const getColumnWidths = (columns) => {
  const shares = columns.map((photos) => 1 / photos.reduce((sum, photo) => sum + heightOf(photo), 0))
  const total = shares.reduce((sum, share) => sum + share)
  return shares.map((share) => (share / total) * 100)
}
