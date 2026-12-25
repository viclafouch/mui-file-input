import generateUtilityClasses from '@mui/material/generateUtilityClasses'

export const fileInputClasses = generateUtilityClasses('MuiFileInput', [
  'root',
  'placeholder',
  'sizeText',
  'clearButton'
])

export type MuiFileInputClasses = typeof fileInputClasses
