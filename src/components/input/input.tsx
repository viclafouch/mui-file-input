import React from 'react'
import { Filename, Label } from './input.styled'

type InputProps = React.ComponentProps<'input'> & {
  text: string | { filename: string; extension: string }
  isPlaceholder: boolean
  ref?: React.Ref<HTMLInputElement>
}

export const Input = ({
  text,
  isPlaceholder,
  placeholder,
  ref,
  ...restInputProps
}: InputProps) => {
  return (
    <Label>
      <input {...restInputProps} ref={ref} />
      {text ? (
        <span
          aria-placeholder={placeholder}
          className={isPlaceholder ? 'MuiFileInput-placeholder' : ''}
        >
          {typeof text === 'string' ? (
            text
          ) : (
            <Filename>
              <span>{text.filename}</span>
              <span>.{text.extension}</span>
            </Filename>
          )}
        </span>
      ) : null}
    </Label>
  )
}
