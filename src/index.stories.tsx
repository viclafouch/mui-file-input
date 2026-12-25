import React from 'react'
import AttachFileIcon from '@mui/icons-material/AttachFile'
import preview from '@storybook-config/preview'
import { MuiFileInput } from './index'

const meta = preview.meta({
  title: 'MuiFileInput',
  component: MuiFileInput
})

const SingleFileInput = () => {
  const [file, setFile] = React.useState<File | null>(null)

  return (
    <MuiFileInput
      label="Your photo"
      placeholder="Choose a file"
      value={file}
      onChange={setFile}
    />
  )
}

const MultipleFilesInput = () => {
  const [files, setFiles] = React.useState<File[]>([])

  return (
    <MuiFileInput
      multiple
      label="Your photos"
      placeholder="Choose your files"
      value={files}
      onChange={setFiles}
      slotProps={{ input: { startAdornment: <AttachFileIcon /> } }}
    />
  )
}

export const Primary = meta.story({
  render: () => {
    return <SingleFileInput />
  }
})

export const Multiple = meta.story({
  render: () => {
    return <MultipleFilesInput />
  }
})
