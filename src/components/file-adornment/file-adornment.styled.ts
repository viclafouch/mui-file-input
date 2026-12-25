import type React from 'react'
import IconButton, { type IconButtonProps } from '@mui/material/IconButton'
import { styled } from '@mui/material/styles'
import Typography, { type TypographyProps } from '@mui/material/Typography'

type WithOwnerState<Props> = Props & {
  ownerState: object
}

export const SizeText: React.ComponentType<WithOwnerState<TypographyProps>> =
  styled(Typography, { name: 'MuiFileInput', slot: 'sizeText' })({
    marginInlineEnd: 2,
    lineHeight: 1
  })

export const ClearButton: React.ComponentType<WithOwnerState<IconButtonProps>> =
  styled(IconButton, { name: 'MuiFileInput', slot: 'clearButton' })({})
