import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { MuiFileInput } from './index'

describe('components/MuiFileInput on the server', () => {
  it('should render without a browser', () => {
    const html = renderToString(
      <MuiFileInput name="file" placeholder="Pick a file" multiple />
    )

    expect(html).toContain('name="file"')
    expect(html).toContain('Pick a file</span>')
  })
})
