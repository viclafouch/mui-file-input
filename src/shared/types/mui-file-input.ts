import type React from 'react'
import type { IconButtonProps } from '@mui/material/IconButton'
import type { SvgIconProps } from '@mui/material/SvgIcon'
import type { TextFieldProps } from '@mui/material/TextField'
import type { TypographyProps } from '@mui/material/Typography'
import type { MuiFileInputClasses } from '@shared/constants/classes'
import type { SlotPropsOf } from '@shared/helpers/slots'

type BaseTextFieldProps = Omit<
  TextFieldProps,
  | 'classes'
  | 'defaultValue'
  | 'inputProps'
  | 'InputProps'
  | 'multiline'
  | 'onChange'
  | 'select'
  | 'slotProps'
  | 'slots'
  | 'type'
  | 'value'
>

type SingleFileProps = {
  multiple?: false
  value?: File | null
  onChange?: (value: File | null) => void
  getInputText?: (value: File | null) => string
  getSizeText?: (value: File | null) => string
}

type MultipleFilesProps = {
  multiple: true
  value?: File[]
  onChange?: (value: File[]) => void
  getInputText?: (value: File[]) => string
  getSizeText?: (value: File[]) => string
}

export type MuiFileInputProps = BaseTextFieldProps &
  (SingleFileProps | MultipleFilesProps) & {
    hideSizeText?: boolean
    classes?: Partial<MuiFileInputClasses>
    slots?: Omit<NonNullable<TextFieldProps['slots']>, 'htmlInput'> & {
      clearIcon?: React.ElementType<SvgIconProps>
    }
    slotProps?: TextFieldProps['slotProps'] & {
      sizeText?: SlotPropsOf<TypographyProps, MuiFileInputOwnerState>
      clearButton?: SlotPropsOf<IconButtonProps, MuiFileInputOwnerState>
    }
  }

export type MuiFileInputOwnerState = MuiFileInputProps & {
  files: File[]
}
