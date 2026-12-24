import { expect, it } from 'vitest'
import config from './vercel.json'

// Vercel refuses to deploy if a header is anything but a key and a value.
it('gives every Vercel header exactly a key and a value', () => {
  for (const rule of config.headers) {
    for (const header of rule.headers) {
      expect(Object.keys(header).sort(), rule.source).toEqual(['key', 'value'])
    }
  }
})
