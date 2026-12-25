import type React from 'react'
import { styled } from '@mui/material/styles'

export const Control: React.ComponentType<React.ComponentProps<'label'>> =
  styled('label')({
    position: 'relative'
  })

const WIDTH_WHATEVER_THE_FILE_NAME = '18em'

export const Text: React.ComponentType<React.ComponentProps<'span'>> = styled(
  'span'
)({
  display: 'flex',
  whiteSpace: 'pre',
  contain: 'inline-size',
  containIntrinsicInlineSize: WIDTH_WHATEVER_THE_FILE_NAME
})

export const NativeInput: React.ComponentType<React.ComponentProps<'input'>> =
  styled('input')({
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    opacity: 0,
    cursor: 'inherit',

    '&::file-selector-button': {
      cursor: 'inherit'
    }
  })

export const Placeholder: React.ComponentType<React.ComponentProps<'span'>> =
  styled('span')(({ theme }) => {
    return {
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      color: (theme.vars ?? theme).palette.text.secondary
    }
  })

export const Basename: React.ComponentType<React.ComponentProps<'span'>> =
  styled('span')({
    overflow: 'hidden',
    textOverflow: 'ellipsis'
  })
