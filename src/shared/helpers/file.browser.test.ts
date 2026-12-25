import { describe, expect, it } from 'vitest'
import { getDisplayedSize } from './file'

describe('helpers/file', () => {
  it.each([
    { bytes: 0, size: '0 B' },
    { bytes: 999, size: '999 B' },
    { bytes: 1000, size: '1 kB' },
    { bytes: 1337, size: '1.34 kB' },
    { bytes: 999_999, size: '1 MB' },
    { bytes: 1_500_000_000, size: '1.5 GB' }
  ])('should format $bytes bytes as $size', ({ bytes, size }) => {
    expect(getDisplayedSize([{ size: bytes }])).toBe(size)
  })
})
