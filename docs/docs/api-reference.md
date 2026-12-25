---
sidebar_position: 3
---

# API Reference

This article discusses the API and props of **MuiFileInput**. Props are defined within `MuiFileInputProps`.

## `value`

- Type: `File` | `null` | `undefined`
- or if `multiple` is present: `File[]` | `undefined`
- Default: `undefined`

### Example

```tsx
const file = new File(["foo"], "foo.txt", {
  type: "text/plain",
});

<MuiFileInput />
<MuiFileInput value={file} />
<MuiFileInput multiple value={[file]} />
```

## `onChange`

- Type: `(value: File | null) => void`
- or if `multiple` is present: `(value: File[]) => void`

Gets called once the user updates the file value.

```tsx
const handleChange = (value) => {}

<MuiFileInput onChange={handleChange} />
```

## `slotProps.htmlInput => accept`

- Type: `string | undefined`
- Default: `undefined`

Like the native `accept` attribute, when present, it specifies that the user is allowed to enter (`png`, `jpeg`, videos, `pdf`..).
Check here for more info: https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/accept

```tsx
<MuiFileInput slotProps={{ htmlInput: { accept: 'video/*' } }} />
<MuiFileInput slotProps={{ htmlInput: { accept: '.png, .jpeg' } }} />
<MuiFileInput slotProps={{ htmlInput: { accept: 'audio/*, .pdf' } }} />
```

## `multiple`

- Type: `boolean`
- Default: `false`

Like the native `multiple` attribute, when present, it specifies that the user is allowed to enter more than one value in the `<input>` element.
The type of the `value` prop will be `File[]` instead of `File`.

```tsx
// TS will throw an error if the value is a single File instead of an array of Files.
<MuiFileInput multiple />
```

## `hideSizeText`

- Type: `boolean`
- Default: `false`

In case you do not want to display the size of the current value.

```tsx
<MuiFileInput hideSizeText />
```

## `getInputText`

- Type: `(value: File | null) => string`
- or if `multiple` is present: `(value: File[]) => string`
- Default: `undefined`

Customize the render text inside the TextField.

```tsx
<MuiFileInput getInputText={(value) => value ? 'Thanks!' : ''} />
```

## `getSizeText`

- Type: `(value: File | null) => string`
- or if `multiple` is present: `(value: File[]) => string`
- Default: `undefined`

Customize the render text inside the size Typography.

```tsx
<MuiFileInput getSizeText={(value) => 'Very big'} />
```

## `clearIconButtonProps`

- Type: `IconButtonProps`
- Default: `{}`

Props of the clear [IconButton](https://mui.com/material-ui/api/icon-button/), to translate its name or to replace its icon.

```tsx
import DeleteIcon from '@mui/icons-material/Delete'

<MuiFileInput
  clearIconButtonProps={{
    title: 'Remove',
    'aria-label': 'Remove',
    children: <DeleteIcon fontSize="small" />
  }}
/>
```
