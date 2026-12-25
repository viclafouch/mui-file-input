import React from 'react'
import InputAdornment from '@mui/material/InputAdornment'
import { fileInputClasses } from '@shared/constants/classes'
import { CloseIcon } from '@shared/constants/icons'
import { joinClassNames, resolveSlotProps } from '@shared/helpers/slots'
import type {
  MuiFileInputOwnerState,
  MuiFileInputProps
} from '@shared/types/mui-file-input'
import { ClearButton, SizeText } from './file-adornment.styled'

type FileAdornmentProps = {
  ownerState: MuiFileInputOwnerState
  size: string
  slotProps: MuiFileInputProps['slotProps']
  onClear: () => void
}

export const FileAdornment = ({
  ownerState,
  size,
  slotProps,
  onClear
}: FileAdornmentProps) => {
  const { classes, slots, files, disabled, hideSizeText } = ownerState
  const ClearIcon = slots?.clearIcon ?? CloseIcon
  const sizeTextProps = resolveSlotProps(slotProps?.sizeText, ownerState)
  const clearButtonProps = resolveSlotProps(slotProps?.clearButton, ownerState)

  return (
    <InputAdornment
      position="end"
      style={{ visibility: files.length > 0 ? 'visible' : 'hidden' }}
    >
      {!hideSizeText ? (
        <SizeText
          variant="caption"
          {...sizeTextProps}
          ownerState={ownerState}
          className={joinClassNames(
            fileInputClasses.sizeText,
            classes?.sizeText,
            sizeTextProps?.className
          )}
        >
          {size}
        </SizeText>
      ) : null}
      <ClearButton
        aria-label="Clear"
        title="Clear"
        size="small"
        {...clearButtonProps}
        ownerState={ownerState}
        disabled={disabled || clearButtonProps?.disabled}
        className={joinClassNames(
          fileInputClasses.clearButton,
          classes?.clearButton,
          clearButtonProps?.className
        )}
        onClick={(event) => {
          clearButtonProps?.onClick?.(event)
          onClear()
        }}
      >
        <ClearIcon fontSize="small" />
      </ClearButton>
    </InputAdornment>
  )
}
