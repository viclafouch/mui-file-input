'use client'

import React from 'react'
import { FileControl } from '@components/file-control/file-control'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import { useThemeProps } from '@mui/material/styles'
import Typography from '@mui/material/Typography'
import { mergeSlotProps, useForkRef } from '@mui/material/utils'
import { CloseIcon } from '@shared/constants/icons'
import {
  formatFileSize,
  getFiles,
  getTotalFilesSize,
  splitFileName
} from '@shared/helpers/file'
import type { MuiFileInputProps } from '@shared/types/mui-file-input'
import { Root } from './mui-file-input.styled'

type InputSlotProps = NonNullable<MuiFileInputProps['slotProps']>['input']

function wrapStartAdornment(inputSlotProps: InputSlotProps): InputSlotProps {
  if (typeof inputSlotProps === 'function') {
    return (ownerState) => {
      const resolvedProps = wrapStartAdornment(inputSlotProps(ownerState))

      return typeof resolvedProps === 'object' ? resolvedProps : {}
    }
  }

  return inputSlotProps?.startAdornment
    ? {
        ...inputSlotProps,
        startAdornment: (
          <InputAdornment position="start">
            {inputSlotProps.startAdornment}
          </InputAdornment>
        )
      }
    : inputSlotProps
}

export const MuiFileInput = (inProps: MuiFileInputProps) => {
  const props = useThemeProps({ props: inProps, name: 'MuiFileInput' })
  const {
    value,
    onChange,
    disabled,
    getInputText,
    getSizeText,
    placeholder = '',
    hideSizeText,
    slotProps,
    multiple,
    className,
    inputRef: inputRefFromProps,
    clearIconButtonProps,
    ...restTextFieldProps
  } = props
  const inputRef = React.useRef<HTMLInputElement>(null)
  const handleInputRef = useForkRef(inputRef, inputRefFromProps)
  const files = getFiles(value)
  const [firstFile] = files

  const updateFiles = (newFiles: File[]) => {
    if (multiple) {
      onChange?.(newFiles)
    } else {
      onChange?.(newFiles[0] ?? null)
    }
  }

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    updateFiles([...(event.target.files ?? [])])
  }

  const handleClear = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault()
    updateFiles([])
  }

  React.useLayoutEffect(() => {
    if (inputRef.current && !firstFile) {
      inputRef.current.value = ''
    }
  }, [firstFile])

  const getText = () => {
    if (!firstFile) {
      return placeholder
    }

    const consumerText = multiple
      ? getInputText?.(value ?? [])
      : getInputText?.(value ?? null)

    return (
      consumerText ??
      (files.length > 1
        ? `${files.length} files`
        : splitFileName(firstFile.name))
    )
  }

  const getSize = () => {
    const defaultSize = firstFile
      ? formatFileSize(getTotalFilesSize(files))
      : ''

    if (value === undefined) {
      return defaultSize
    }

    const consumerSize = multiple ? getSizeText?.(value) : getSizeText?.(value)

    return consumerSize ?? defaultSize
  }

  const text = getText()
  const hasStartAdornment =
    typeof slotProps?.input === 'function' ||
    Boolean(slotProps?.input?.startAdornment)

  return (
    <Root
      type="file"
      {...restTextFieldProps}
      ownerState={props}
      disabled={disabled}
      inputRef={handleInputRef}
      onChange={handleChange}
      className={`MuiFileInput-TextField ${className || ''}`}
      slotProps={{
        ...slotProps,
        inputLabel: mergeSlotProps(slotProps?.inputLabel, {
          shrink: text !== '' || hasStartAdornment
        }),
        input: mergeSlotProps(wrapStartAdornment(slotProps?.input), {
          endAdornment: (
            <InputAdornment
              position="end"
              style={{ visibility: firstFile ? 'visible' : 'hidden' }}
            >
              {!hideSizeText ? (
                <Typography
                  variant="caption"
                  sx={{ marginInlineEnd: '2px', lineHeight: 1 }}
                  className="MuiFileInput-Typography-size-text"
                >
                  {getSize()}
                </Typography>
              ) : null}
              <IconButton
                aria-label="Clear"
                title="Clear"
                size="small"
                {...clearIconButtonProps}
                disabled={disabled || clearIconButtonProps?.disabled}
                className={`MuiFileInput-ClearIconButton ${clearIconButtonProps?.className || ''}`}
                onClick={(event) => {
                  handleClear(event)
                  clearIconButtonProps?.onClick?.(event)
                }}
              >
                {clearIconButtonProps?.children ?? (
                  <CloseIcon fontSize="small" />
                )}
              </IconButton>
            </InputAdornment>
          ),
          inputComponent: FileControl
        }),
        htmlInput: mergeSlotProps(slotProps?.htmlInput, {
          text,
          isPlaceholder: !firstFile,
          multiple
        })
      }}
    />
  )
}
