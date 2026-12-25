> For AI agents: the index of this documentation is at https://viclafouch.github.io/mui-file-input/llms.txt

# MUI file input

> A file input designed for the React library MUI

This file contains all documentation content in a single document following the llmstxt.org standard.

## Getting Started

### Install

```bash
npm install mui-file-input
```

It needs [MUI](https://mui.com/material-ui/getting-started/installation/) 9, with the styling engine that MUI installs, and React 19. It supports [the browsers of MUI](https://mui.com/material-ui/getting-started/supported-platforms/).

### Simple usage

```jsx
import React from 'react'
import { MuiFileInput } from 'mui-file-input'

const MyComponent = () => {
  const [value, setValue] = React.useState(null)

  const handleChange = (newValue) => {
    setValue(newValue)
  }

  return (
    <MuiFileInput value={value} onChange={handleChange} />
  )
}
```

### Next.js and TanStack Start

The components render on the server and carry `'use client'`: import them from a Server Component or a Client Component, with nothing to transpile.

In the App Router, MUI needs [its cache provider](https://mui.com/material-ui/integrations/nextjs/) in the root layout. Without it, React reports a hydration error, for any MUI component.

Without a `value`, the component keeps the chosen file itself. With a `name`, it sends it with its form. A Server Component can use it without any state:

```jsx
<form action={save}>
  <MuiFileInput name="file" />
</form>
```

---

## API Reference

The props are defined within `MuiFileInputProps`.

### `value`

- Type: `File | null`
- or if `multiple` is present: `File[]`
- Default: `undefined`: the component keeps the files itself

Start a controlled value at `null`, or `[]` with `multiple`, not at `undefined`. Give a new array at each change: an array changed in place is not seen.

```tsx
const file = new File(['foo'], 'foo.txt', { type: 'text/plain' })

<MuiFileInput />
<MuiFileInput value={file} />
<MuiFileInput multiple value={[file]} />
```

### `onChange`

- Type: `(value: File | null) => void`
- or if `multiple` is present: `(value: File[]) => void`
- Default: `undefined`

Gets called once the user updates the file value.

```tsx
const handleChange = (value) => {
  /**
  value: File
  **/
}

<MuiFileInput onChange={handleChange} />
```

### `slotProps.htmlInput => accept`

- Type: `string`
- Default: `undefined`

The native [`accept`](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/accept) attribute: the types of files that the user can choose.

```tsx
<MuiFileInput slotProps={{ htmlInput: { accept: 'video/*' } }} />
<MuiFileInput slotProps={{ htmlInput: { accept: '.png, .jpeg' } }} />
<MuiFileInput slotProps={{ htmlInput: { accept: 'audio/*, .pdf' } }} />
```

### `multiple`

- Type: `boolean`
- Default: `false`

Lets the user choose several files. [`value`](#value) is then a `File[]`.

```tsx
<MuiFileInput multiple />
```

### `hideSizeText`

- Type: `boolean`
- Default: `false`

Hides the size of the files.

```tsx
<MuiFileInput hideSizeText />
```

### `getInputText`

- Type: `(value: File | null) => string`
- or if `multiple` is present: `(value: File[]) => string`
- Default: `undefined`

The text displayed for the chosen files, their name by default.

```tsx
<MuiFileInput getInputText={(value) => value?.name.toUpperCase() ?? ''} />
```

### `getSizeText`

- Type: `(value: File | null) => string`
- or if `multiple` is present: `(value: File[]) => string`
- Default: `undefined`

The text of the size.

```tsx
<MuiFileInput getSizeText={(value) => 'Very big'} />
```

### `slots`, `slotProps`, `classes`

See [Customization](https://viclafouch.github.io/mui-file-input/docs/css.md).

---

## Customization

`MuiFileInput` follows the conventions of [the MUI components](https://mui.com/material-ui/customization/overriding-component-structure/): the same `slots`, `slotProps`, `classes`, `sx` and theme keys.

### Slots

| Slot | Element | `slotProps` | `slots` | Class | Theme |
| --- | --- | --- | --- | --- | --- |
| `root` | The root element, a [TextField](https://mui.com/material-ui/api/text-field/) | | | `.MuiFileInput-root` | yes |
| `sizeText` | The [Typography](https://mui.com/material-ui/api/typography/) of the size | yes |  | `.MuiFileInput-sizeText` | yes |
| `clearButton` | The [IconButton](https://mui.com/material-ui/api/icon-button/) that removes the files | yes |  | `.MuiFileInput-clearButton` | yes |
| `clearIcon` | The icon of that button |  | yes |  |  |
| `placeholder` | The placeholder |  |  | `.MuiFileInput-placeholder` |  |

The slots of the [TextField](https://mui.com/material-ui/api/text-field/#slots) itself work too: `input`, `inputLabel` and `formHelperText`, and `htmlInput` for `slotProps` alone.

### `slotProps`

The props of a slot, as an object or as a function. The function receives the `ownerState`: the props of the component and its state. Here, it also holds the chosen `files`.

```jsx
import DeleteIcon from '@mui/icons-material/Delete'

<MuiFileInput
  slots={{ clearIcon: DeleteIcon }}
  slotProps={{
    clearButton: ({ files }) => ({
      title: 'Supprimer',
      'aria-label': `Supprimer ${files.length} fichier(s)`
    })
  }}
/>
```

To add an icon before the text, use the `input` slot of the TextField:

```jsx
import AttachFileIcon from '@mui/icons-material/AttachFile'
import InputAdornment from '@mui/material/InputAdornment'

<MuiFileInput
  slotProps={{
    input: {
      startAdornment: (
        <InputAdornment position="start">
          <AttachFileIcon />
        </InputAdornment>
      )
    }
  }}
/>
```

### `slots`

A component that replaces the one of a slot. It receives the props of the slot and its `ownerState`, except for an icon, which receives the props of an [SvgIcon](https://mui.com/material-ui/api/svg-icon/).

### Classes

Target a class name, or take it from the exported `fileInputClasses`:

```jsx
import { styled } from '@mui/material/styles'
import { MuiFileInput, fileInputClasses } from 'mui-file-input'

const StyledMuiFileInput = styled(MuiFileInput)({
  [`& .${fileInputClasses.sizeText}`]: {
    opacity: 0.8
  }
})
```

To add your own classes to the slots, with Tailwind CSS for example, use the `classes` prop:

```jsx
<MuiFileInput classes={{ root: 'my-root', sizeText: 'my-class' }} />
```

### Theme

The theme customizes every `MuiFileInput` of your app, as it does [any MUI component](https://mui.com/material-ui/customization/theme-components/).

```jsx
import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  components: {
    MuiFileInput: {
      defaultProps: { placeholder: 'Choose a file' },
      styleOverrides: {
        root: {
          maxWidth: 400,
          variants: [{ props: { multiple: true }, style: { minWidth: 300 } }]
        },
        sizeText: { fontWeight: 700 }
      }
    }
  }
})
```

In TypeScript, declare the component once in your app, as [MUI does for a custom component](https://mui.com/material-ui/customization/creating-themed-components/#typescript):

```ts
import type { ComponentsOverrides, Theme } from '@mui/material/styles'
import type { MuiFileInputProps } from 'mui-file-input'

declare module '@mui/material/styles' {
  interface ComponentNameToClassKey {
    MuiFileInput: 'root' | 'sizeText' | 'clearButton'
  }

  interface ComponentsPropsList {
    MuiFileInput: Partial<MuiFileInputProps>
  }

  interface Components {
    MuiFileInput?: {
      defaultProps?: ComponentsPropsList['MuiFileInput']
      styleOverrides?: ComponentsOverrides<Omit<Theme, 'components'>>['MuiFileInput']
    }
  }
}
```

---

## TextField inheritance

`MuiFileInput` also accepts the props of the MUI [TextField](https://mui.com/material-ui/api/text-field/), except `multiline`, `select`, `type`, `inputProps` and `InputProps`. For the last two, use [`slotProps`](https://viclafouch.github.io/mui-file-input/docs/css.md#slotprops).

```jsx
<MuiFileInput size="small" variant="outlined" disabled />
```

---

## Playground

Need to play around with **MuiFileInput** in a live environment before deciding if it's the right fit? No problem.

[![Open in CodeSandbox](https://codesandbox.io/static/img/play-codesandbox.svg)](https://codesandbox.io/s/mui-file-input-t9epbm?fontsize=14&hidenavigation=1&theme=dark)

---

## React Hook Form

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

---

## TypeScript

The package ships its types. The props are defined within the `MuiFileInputProps` type.

```tsx
import React from 'react'
import { MuiFileInput } from 'mui-file-input'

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
