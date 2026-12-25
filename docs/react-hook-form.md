> For AI agents: the index of this documentation is at https://viclafouch.github.io/mui-file-input/llms.txt

# React Hook Form

> Use MuiFileInput in a form of React Hook Form, with validation.

`MuiFileInput` in a form of [React Hook Form](https://react-hook-form.com/):

```tsx
import React from 'react'
import Button from '@mui/material/Button'
import { MuiFileInput } from 'mui-file-input'
import { Controller, useForm } from 'react-hook-form'

const App = () => {
  const { control, handleSubmit } = useForm({
    defaultValues: {
      file: null
    }
  })

  const onSubmit = (data) => {
    alert(data.file.name)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Controller
        name="file"
        control={control}
        rules={{ validate: (file) => file !== null }}
        render={({ field: { ref, ...field }, fieldState }) => (
          <MuiFileInput
            {...field}
            inputRef={ref}
            helperText={fieldState.invalid ? 'Choose a file' : ''}
            error={fieldState.invalid}
          />
        )}
      />
      <div>
        <Button type="submit" variant="contained" sx={{ mt: 2 }}>
          Submit
        </Button>
      </div>
    </form>
  )
}
```

[![Open in CodeSandbox](https://codesandbox.io/static/img/play-codesandbox.svg)](https://codesandbox.io/s/react-hook-form-with-mui-file-input-llrkce?fontsize=14&hidenavigation=1&theme=dark)
