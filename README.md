<div align="center">
  <img src="https://viclafouch.github.io/mui-file-input/img/logo.svg" height="80" alt="" />
  <h1>MUI file input</h1>
  <p>A file input for <a href="https://mui.com/">MUI</a></p>
  <img src="https://github.com/viclafouch/mui-file-input/blob/main/mui-file-input.gif" width="100%" alt="The file input in use" />
</div>

```bash
npm install mui-file-input
```

It needs MUI 9 and React 19.

```jsx
import React from 'react'
import { MuiFileInput } from 'mui-file-input'

const MyComponent = () => {
  const [file, setFile] = React.useState(null)

  return <MuiFileInput value={file} onChange={(newFile) => setFile(newFile)} />
}
```

[Documentation](https://viclafouch.github.io/mui-file-input/) · [llms.txt](https://viclafouch.github.io/mui-file-input/llms.txt) · [Releases](https://github.com/viclafouch/mui-file-input/releases) · [MIT License](https://github.com/viclafouch/mui-file-input/blob/main/LICENSE)
