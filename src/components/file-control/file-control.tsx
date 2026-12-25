import React from 'react'
import type { FileName } from '@shared/helpers/file'
import {
  Basename,
  Control,
  NativeInput,
  Placeholder,
  Text
} from './file-control.styled'

type FileControlProps = React.ComponentProps<'input'> & {
  text: string | FileName
  isPlaceholder: boolean
  placeholderClassName: string
}

export const FileControl = ({
  text,
  isPlaceholder,
  placeholderClassName,
  placeholder,
  className,
  style,
  ...restInputProps
}: FileControlProps) => {
  const { basename, extension } =
    typeof text === 'string' ? { basename: text, extension: '' } : text
  const displayedText = `${basename}${extension}`

  return (
    <Control className={className} style={style}>
      <NativeInput title={displayedText} {...restInputProps} />
      <Text>
        {isPlaceholder ? (
          <Placeholder className={placeholderClassName}>
            {displayedText}
          </Placeholder>
        ) : (
          <>
            <Basename>{basename}</Basename>
            <span>{extension}</span>
          </>
        )}
      </Text>
    </Control>
  )
}
