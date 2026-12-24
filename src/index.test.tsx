import React from 'react'
import axe from 'axe-core'
import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import { MuiFileInput } from './index'

describe('components/MuiFileInput', () => {
  it('should not crash', () => {
    const screen = render(<MuiFileInput />)

    expect(screen.getByTitle('Clear')).toBeInTheDocument()
  })

  it('should apply slotProps.htmlInput props to the native input', () => {
    const screen = render(
      <MuiFileInput
        label="Upload"
        slotProps={{
          htmlInput: {
            accept: '.xlsx'
          }
        }}
      />
    )
    const input = screen.getByLabelText('Upload')

    expect(input).toHaveAttribute('accept', '.xlsx')
  })

  it('should meet accessibility standard WCAG 2.2AAA', async () => {
    const { container } = render(<MuiFileInput label="test label" />)
    const results = await axe.run(container, {
      runOnly: {
        type: 'tag',
        values: [
          'wcag2a',
          'wcag2aa',
          'wcag2aaa',
          'wcag21a',
          'wcag21aa',
          'wcag21aaa',
          'wcag22a',
          'wcag22aa',
          'wcag22aaa'
        ]
      }
    })

    expect(results.violations).toHaveLength(0)
  })
})
