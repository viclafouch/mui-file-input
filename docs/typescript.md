> For AI agents: the index of this documentation is at https://viclafouch.github.io/mui-file-input/llms.txt

# TypeScript

> Use MuiFileInput with its types, in a complete example.

The package ships its types. The props are defined within the `MuiFileInputProps` type.

```tsx
import React from 'react'
import { MuiFileInput, type MuiFileInputProps } from 'mui-file-input'

const MyComponent = () => {
  const [value, setValue] = React.useState<File | null>(null)

  const handleChange = (newValue: File | null) => {
    setValue(newValue)
  }

  return (
    <MuiFileInput
      value={value}
      onChange={handleChange}
      hideSizeText
    />
  )
}
```
