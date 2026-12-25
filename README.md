<div align="center">
  <img src="https://viclafouch.github.io/mui-file-input/img/logo.svg" width="80" />
</div>
<div align="center">
<h1>Material UI file input</h1>
  <p>A file input designed for the React library <a href="https://mui.com/">MUI (Material UI)</a></p>
</div>
<div align="center">

[![license](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/viclafouch/mui-file-input/blob/main/LICENSE)
![ts](https://badgen.net/badge/Built%20With/TypeScript/blue)
[![npm](https://img.shields.io/npm/v/mui-file-input)](https://www.npmjs.com/package/mui-file-input)

</div>

## Installation

```
npm install mui-file-input
```

## Usage

```jsx
import React from 'react'
import { MuiFileInput } from 'mui-file-input'

const MyComponent = () => {
  const [value, setValue] = React.useState(null)

  const handleChange = (newValue) => {
    setValue(newValue)
  }

  return <MuiFileInput value={value} onChange={handleChange} />
}
```

## Next.js integration

The components carry `'use client'`: import them from a Server Component or a Client Component, with nothing to configure.

## [Documentation](https://viclafouch.github.io/mui-file-input/)

## Migrate from v9 to v10

- MUI 9 and React 19 are required. With MUI 7 or React 18, stay on v9.
- The supported browsers are [those of MUI 9](https://mui.com/material-ui/getting-started/supported-platforms/): Chrome 117, Edge 121, Firefox 121 and Safari 17.
- The components carry `'use client'`: `transpilePackages` is no longer needed in Next.js.
- `slotProps` also takes functions, and your handlers run beside those of the component instead of replacing them.
- The theme customizes the component through `components.MuiFileInput`: `defaultProps`, `styleOverrides` and `variants`.
- The text lines up with the one of a `TextField`, in the three variants. Remove any padding that your styles add to make up for it.
- The clear button shows an icon by default. `clearIconButtonProps.children` still replaces it, and `clearIconButtonProps.onClick` now runs after the file is cleared instead of replacing the clearing.
- The label stays above the text as soon as there is a file or a placeholder.
- The published file is now `dist/index.js`. An import of `mui-file-input` stays the same. An import of `mui-file-input/dist/mui-file-input.es.js` must become `mui-file-input`.
- `package.json` has no `main` field anymore, only `exports`. A tool that does not read `exports`, such as webpack 4, no longer finds the package.
- `pretty-bytes` is gone: the package has no dependency. A size of `999 999` bytes now reads `1 MB` instead of `1000 kB`.
- The published file is no longer minified: the bundler of your app does it.
- The package declares `sideEffects: false`, so a bundler drops what your app does not use.

## Changelog

Go to [GitHub Releases](https://github.com/viclafouch/mui-file-input/releases)

## TypeScript

This library comes with TypeScript "typings". If you happen to find any bugs in those, create an issue.

### 🐛 Bugs

Please file an issue for bugs, missing documentation, or unexpected behavior.

### 💡 Feature Requests

Please file an issue to suggest new features. Vote on feature requests by adding
a 👍. This helps maintainers prioritize what to work on.

## LICENSE

MIT
