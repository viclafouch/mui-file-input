> For AI agents: the index of this documentation is at https://viclafouch.github.io/mui-file-input/llms.txt

# Getting Started

> Install mui-file-input, render a first file input, and use it with Next.js and TanStack Start.

## Install

```bash
npm install mui-file-input
```

It needs [MUI](https://mui.com/material-ui/getting-started/installation/) 9, with the styling engine that MUI installs, and React 19. It supports [the browsers of MUI](https://mui.com/material-ui/getting-started/supported-platforms/).

## Simple usage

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

## Next.js and TanStack Start

The components render on the server and carry `'use client'`: import them from a Server Component or a Client Component, with nothing to transpile.

In the App Router, MUI needs [its cache provider](https://mui.com/material-ui/integrations/nextjs/) in the root layout. Without it, React reports a hydration error, for any MUI component.

Without a `value`, the component keeps the chosen file itself. With a `name`, it sends it with its form. A Server Component can use it without any state:

```jsx
<form action={save}>
  <MuiFileInput name="file" />
</form>
```
