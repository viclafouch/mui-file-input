> For AI agents: the index of this documentation is at https://viclafouch.github.io/mui-file-input/llms.txt

# API Reference

> Every prop of MuiFileInput, with its type, its default and an example.

The props are defined within `MuiFileInputProps`.

## `value`

- Type: `File` | `null` | `undefined`
- or if `multiple` is present: `File[]` | `undefined`
- Default: `undefined`: the component keeps the files itself

Start a controlled value at `null`, or `[]` with `multiple`, not at `undefined`. Give a new array at each change: an array changed in place is not seen.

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

The native [`accept`](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/accept) attribute: the types of files that the user can choose.

```tsx
<MuiFileInput slotProps={{ htmlInput: { accept: 'video/*' } }} />
<MuiFileInput slotProps={{ htmlInput: { accept: '.png, .jpeg' } }} />
<MuiFileInput slotProps={{ htmlInput: { accept: 'audio/*, .pdf' } }} />
```

## `multiple`

- Type: `boolean`
- Default: `false`

Lets the user choose several files. [`value`](#value) is then a `File[]`.

```tsx
<MuiFileInput multiple />
```

## `hideSizeText`

- Type: `boolean`
- Default: `false`

Hides the size of the files.

```tsx
<MuiFileInput hideSizeText />
```

## `getInputText`

- Type: `(value: File | null) => string`
- or if `multiple` is present: `(value: File[]) => string`
- Default: `undefined`

The text displayed for the chosen files, their name by default.

```tsx
<MuiFileInput getInputText={(value) => value?.name.toUpperCase() ?? ''} />
```

## `getSizeText`

- Type: `(value: File | null) => string`
- or if `multiple` is present: `(value: File[]) => string`
- Default: `undefined`

The text of the size.

```tsx
<MuiFileInput getSizeText={(value) => 'Very big'} />
```

## `slots`, `slotProps`, `classes`

See [Customization](https://viclafouch.github.io/mui-file-input/docs/css.md).
