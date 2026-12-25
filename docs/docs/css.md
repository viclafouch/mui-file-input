---
sidebar_position: 5
---

# CSS

Like any component, if you want to override a component's styles using custom classes, you can use the `className` prop.

```jsx
<MuiFileInput className="my-class-name" />
```

Then, you can use the different global class names (see below) to target an element of `MuiFileInput`.

| 	Global class                            | Description                                                                                                                   |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `.MuiFileInput-TextField`                        | 	Styles applied to the root element.                                                                                                                   |
| `.MuiFileInput-Typography-size-text`                        | 	Styles applied to the size [Typography](https://mui.com/material-ui/api/typography/).                                                                                                                |
| `.MuiFileInput-ClearIconButton`                        | 	Styles applied to the clear [IconButton](https://mui.com/material-ui/api/icon-button/) component.                                                                                                       |
| `.MuiFileInput-placeholder`                        | 	Styles applied to the placeholder.                                                                                                                   |

For example: target the `.MuiFileInput-Typography-size-text` global class name to customize the size text.

## Example with styled-components / emotion

```jsx
import { styled } from 'styled-components' // or emotion
import { MuiFileInput } from 'mui-file-input'

const MuiFileInputStyled = styled(MuiFileInput)`
  & input + span {
    color: red;
  }
`

function MyComponent() {
  return <MuiFileInputStyled />
}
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
        root: { minWidth: 300 }
      }
    }
  }
})
```

In TypeScript, declare the component once in your app, as [MUI does for a custom component](https://mui.com/material-ui/customization/creating-themed-components/#typescript):

```ts
import type { ComponentsOverrides, ComponentsVariants, Theme } from '@mui/material/styles'
import type { MuiFileInputProps } from 'mui-file-input'

declare module '@mui/material/styles' {
  interface ComponentNameToClassKey {
    MuiFileInput: 'root'
  }

  interface ComponentsPropsList {
    MuiFileInput: Partial<MuiFileInputProps>
  }

  interface Components {
    MuiFileInput?: {
      defaultProps?: ComponentsPropsList['MuiFileInput']
      styleOverrides?: ComponentsOverrides<Theme>['MuiFileInput']
      variants?: ComponentsVariants['MuiFileInput']
    }
  }
}
```
