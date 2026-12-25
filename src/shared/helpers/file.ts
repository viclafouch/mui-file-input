const UNITS = ['B', 'kB', 'MB', 'GB', 'TB', 'PB']
const BYTES_PER_UNIT = 1000
const SIGNIFICANT_DIGITS = 3

function roundSize(size: number): number {
  return Number(size.toPrecision(SIGNIFICANT_DIGITS))
}

function formatFileSize(bytes: number): string {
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

export function matchIsSameFiles(
  filesA: readonly File[],
  filesB: readonly File[]
): boolean {
  return (
    filesA.length === filesB.length &&
    filesA.every((file, index) => {
      return file === filesB[index]
    })
  )
}

export function setNativeFiles(
  input: HTMLInputElement,
  files: readonly File[]
) {
  if (files.length === 0) {
    input.value = ''
  } else if ('DataTransfer' in globalThis) {
    const transfer = new DataTransfer()

    for (const file of files) {
      transfer.items.add(file)
    }

    Reflect.set(input, 'files', transfer.files)
  }
}

type SizedFile = Pick<File, 'size'>

function getTotalFilesSize(files: readonly SizedFile[]): number {
  return files.reduce((total, file) => {
    return total + file.size
  }, 0)
}

export type FileName = {
  basename: string
  extension: string
}

function splitFileName(name: string): FileName {
  const lastDotIndex = name.lastIndexOf('.')

  return lastDotIndex === -1
    ? { basename: name, extension: '' }
    : {
        basename: name.slice(0, lastDotIndex),
        extension: name.slice(lastDotIndex)
      }
}

export function getDisplayedSize(files: readonly SizedFile[]): string {
  return files.length > 0 ? formatFileSize(getTotalFilesSize(files)) : ''
}

type GetDisplayedTextParams = {
  files: readonly File[]
  placeholder: string
  customText: string | undefined
}

export function getDisplayedText({
  files,
  placeholder,
  customText
}: GetDisplayedTextParams): string | FileName {
  const [firstFile, ...otherFiles] = files

  if (!firstFile) {
    return placeholder
  }

  const defaultText =
    otherFiles.length > 0
      ? `${files.length} files`
      : splitFileName(firstFile.name)

  return customText ?? defaultText
}
