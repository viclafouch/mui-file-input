import React from 'react'
import { matchIsSameFiles, setNativeFiles } from '@shared/helpers/file'

export function useNativeFiles(
  inputRef: React.RefObject<HTMLInputElement | null>,
  files: readonly File[]
) {
  const nativeFilesRef = React.useRef<readonly File[]>([])
  const pickedFilesRef = React.useRef(new WeakSet<File>())
  const [, renderAgain] = React.useReducer((count: number) => {
    return count + 1
  }, 0)

  React.useLayoutEffect(() => {
    const isEveryFilePicked = files.every((file) => {
      return pickedFilesRef.current.has(file)
    })

    if (
      inputRef.current &&
      isEveryFilePicked &&
      !matchIsSameFiles(nativeFilesRef.current, files)
    ) {
      nativeFilesRef.current = files
      setNativeFiles(inputRef.current, files)
    }
  })

  return (nativeFiles: readonly File[]) => {
    nativeFilesRef.current = nativeFiles

    for (const file of nativeFiles) {
      pickedFilesRef.current.add(file)
    }

    renderAgain()
  }
}
