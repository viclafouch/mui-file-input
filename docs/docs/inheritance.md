---
description: The props of the MUI TextField that MuiFileInput accepts, and those it refuses.
sidebar_position: 4
---

# TextField inheritance

`MuiFileInput` also accepts the props of the MUI [TextField](https://mui.com/material-ui/api/text-field/), except `multiline`, `select`, `type`, `inputProps` and `InputProps`. For the last two, use [`slotProps`](./css.md#slotprops).

### Example

```jsx
import AttachFileIcon from '@mui/icons-material/AttachFile'
import InputAdornment from '@mui/material/InputAdornment'

<MuiFileInput
  size="small"
  variant="outlined"
  disabled
  slotProps={{
    htmlInput: {
      accept: 'video/*'
    },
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
