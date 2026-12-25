const UNITS = ['B', 'kB', 'MB', 'GB', 'TB', 'PB']
const BYTES_PER_UNIT = 1000
const SIGNIFICANT_DIGITS = 3

function roundSize(size: number): number {
  return Number(size.toPrecision(SIGNIFICANT_DIGITS))
}

export function formatFileSize(bytes: number): string {
  let unitIndex = 0
  let size = bytes

  while (roundSize(size) >= BYTES_PER_UNIT && unitIndex < UNITS.length - 1) {
    unitIndex += 1
    size = bytes / BYTES_PER_UNIT ** unitIndex
  }

  return `${roundSize(size)} ${UNITS[unitIndex]}`
}

export function getFiles(value: File | File[] | null | undefined): File[] {
  return [value].flat().filter((file) => {
    return file instanceof File
  })
}

export function getTotalFilesSize(files: readonly File[]): number {
  return files.reduce((total, file) => {
    return total + file.size
  }, 0)
}

export type FileName = {
  basename: string
  extension: string
}

export function splitFileName(name: string): FileName {
  const lastDotIndex = name.lastIndexOf('.')

  return lastDotIndex === -1
    ? { basename: name, extension: '' }
    : {
        basename: name.slice(0, lastDotIndex),
        extension: name.slice(lastDotIndex)
      }
}
