'use client'

import React from 'react'
import { FileAdornment } from '@components/file-adornment/file-adornment'
import { FileControl } from '@components/file-control/file-control'
import { useThemeProps } from '@mui/material/styles'
import { mergeSlotProps, useControlled, useForkRef } from '@mui/material/utils'
import { fileInputClasses } from '@shared/constants/classes'
import {
  getDisplayedSize,
  getDisplayedText,
  getFiles
} from '@shared/helpers/file'
import { joinClassNames } from '@shared/helpers/slots'
import { useFormReset } from '@shared/hooks/use-form-reset'
import { useNativeFiles } from '@shared/hooks/use-native-files'
import type { MuiFileInputProps } from '@shared/types/mui-file-input'
import { Root } from './mui-file-input.styled'

function matchHasStartAdornment(
  inputSlotProps: NonNullable<MuiFileInputProps['slotProps']>['input']
): boolean {
  return (
    typeof inputSlotProps === 'function' ||
    Boolean(inputSlotProps?.startAdornment)
  )
}

export const MuiFileInput = (inProps: MuiFileInputProps) => {
  const props = useThemeProps({ props: inProps, name: 'MuiFileInput' })
  const {
    value: valueFromProps,
    onChange,
    multiple,
    getInputText,
    getSizeText,
    hideSizeText = false,
    placeholder = '',
    disabled = false,
    classes,
    className,
    slots,
    slotProps,
    inputRef: inputRefFromProps,
    ...restTextFieldProps
  } = props
  const inputRef = React.useRef<HTMLInputElement>(null)
  const handleInputRef = useForkRef(inputRef, inputRefFromProps)
  const [value, setValue] = useControlled<File | File[] | null>({
    controlled: valueFromProps,
    default: null,
    name: 'MuiFileInput',
    state: 'value'
  })
  const files = getFiles(value)
  const handleNativeFiles = useNativeFiles(inputRef, files)
  const [firstFile] = files
  const ownerState = {
    ...props,
    disabled,
    hideSizeText,
    files
  }

  const updateFiles = (newFiles: File[]) => {
    if (multiple) {
      setValue(newFiles)
      onChange?.(newFiles)
    } else {
      const newFile = newFiles[0] ?? null
      setValue(newFile)
      onChange?.(newFile)
    }
  }

  useFormReset(inputRef, () => {
    setValue(null)
    setTimeout(() => {
      handleNativeFiles([])
    }, 0)
  })

  const getCustomText = (file: File) => {
    return multiple ? getInputText?.(files) : getInputText?.(file)
  }

  const text = getDisplayedText({
    files,
    placeholder,
    customText: firstFile && getCustomText(firstFile)
  })
  const size = multiple
    ? getSizeText?.(files)
    : getSizeText?.(firstFile ?? null)

  return (
    <Root
      {...restTextFieldProps}
      type="file"
      ownerState={ownerState}
      disabled={disabled}
      inputRef={handleInputRef}
      onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
        const newFiles = [...(event.target.files ?? [])]
        updateFiles(newFiles)
        handleNativeFiles(newFiles)
      }}
      className={joinClassNames(
        fileInputClasses.root,
        classes?.root,
        className
      )}
      slots={slots}
      slotProps={{
        ...slotProps,
        inputLabel: mergeSlotProps(slotProps?.inputLabel, {
          shrink: text !== '' || matchHasStartAdornment(slotProps?.input)
        }),
        input: mergeSlotProps(slotProps?.input, {
          endAdornment: (
            <FileAdornment
              ownerState={ownerState}
              size={size ?? getDisplayedSize(files)}
              slotProps={slotProps}
              onClear={() => {
                updateFiles([])
              }}
            />
          ),
          inputComponent: FileControl
        }),
        htmlInput: mergeSlotProps(slotProps?.htmlInput, {
          text,
          isPlaceholder: !firstFile,
          placeholderClassName: joinClassNames(
            fileInputClasses.placeholder,
            classes?.placeholder
          ),
          multiple
        })
      }}
    />
  )
}
