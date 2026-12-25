> For AI agents: the index of this documentation is at https://viclafouch.github.io/mui-file-input/llms.txt

# Customization

> Style MuiFileInput and replace its parts with slots, slotProps, classes and the MUI theme.

`MuiFileInput` follows the conventions of [the MUI components](https://mui.com/material-ui/customization/overriding-component-structure/): the same `slots`, `slotProps`, `classes`, `sx` and theme keys.

## Slots

| Slot | Element | `slotProps` | `slots` | Class | Theme |
| --- | --- | --- | --- | --- | --- |
| `root` | The root element, a [TextField](https://mui.com/material-ui/api/text-field/) | | | `.MuiFileInput-root` | yes |
| `sizeText` | The [Typography](https://mui.com/material-ui/api/typography/) of the size | yes |  | `.MuiFileInput-sizeText` | yes |
| `clearButton` | The [IconButton](https://mui.com/material-ui/api/icon-button/) that removes the files | yes |  | `.MuiFileInput-clearButton` | yes |
| `clearIcon` | The icon of that button |  | yes |  |  |
| `placeholder` | The placeholder |  |  | `.MuiFileInput-placeholder` |  |

The slots of the [TextField](https://mui.com/material-ui/api/text-field/#slots) itself work too: `input`, `inputLabel` and `formHelperText`, and `htmlInput` for `slotProps` alone.

## `slotProps`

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

## `slots`

A component that replaces the one of a slot. It receives the props of the slot and its `ownerState`, except for an icon, which receives the props of an [SvgIcon](https://mui.com/material-ui/api/svg-icon/).

## Classes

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

## Theme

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
