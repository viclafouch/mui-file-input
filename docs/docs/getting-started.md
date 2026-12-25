---
sidebar_position: 1
---

# Getting Started

## Install
```bash
npm install mui-file-input
```

This package requires the following peer dependencies:

- `@mui/material` >= 9.0.0
- `@emotion/react` >= 11.5.0
- `@emotion/styled` >= 11.3.0
- `react` >= 19.0.0
- `react-dom` >= 19.0.0

## Simple usage

Here is a simple usage for using the component:

```tsx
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

## Next.js integration

The components carry `'use client'`: import them from a Server Component or a Client Component, with nothing to configure.

## Congratulations!

That's all, now let's deep dive into the [props](/docs/api-reference).
