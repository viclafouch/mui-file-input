import React from 'react'
import axe from 'axe-core'
import { describe, expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { page, userEvent } from 'vitest/browser'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import TextField from '@mui/material/TextField'
import { fileInputClasses, MuiFileInput } from './index'

const PHOTO_SIZE = 1500
const LONG_NAME = 'long-name-long-name-long-name-long-name'
const REPEATS_WIDER_THAN_THE_SCREEN = 5
const MIN_READABLE_WIDTH = 300
const photo = new File(['x'.repeat(PHOTO_SIZE)], 'holiday.photo.png', {
  type: 'image/png'
})
const notes = new File(['notes'], 'README')

type SingleFileInputProps = {
  onChange?: (file: File | null) => void
}

const SingleFileInput = ({ onChange }: SingleFileInputProps) => {
  const [file, setFile] = React.useState<File | null>(null)

  return (
    <MuiFileInput
      label="Upload"
      placeholder="Pick a file"
      value={file}
      onChange={(newFile) => {
        setFile(newFile)
        onChange?.(newFile)
      }}
    />
  )
}

function getInput() {
  return page.getByLabelText('Upload')
}

function getNativeFilesCount() {
  const element = getInput().element()

  return element instanceof HTMLInputElement ? element.files?.length : undefined
}

function getSentNames() {
  return new FormData(document.forms[0]).getAll('file').map((file) => {
    return file instanceof File ? file.name : file
  })
}

function getInsetOfText(element: Element) {
  const root = element.closest('.MuiInputBase-root')
  const control = element.closest('.MuiInputBase-input')

  if (!root || !control) {
    throw new Error('The text is outside of an input')
  }

  return (
    control.getBoundingClientRect().left -
    root.getBoundingClientRect().left +
    Number.parseFloat(getComputedStyle(control).paddingLeft)
  )
}

const LastFileInput = () => {
  const [files, setFiles] = React.useState<File[]>([])

  return (
    <MuiFileInput
      label="Upload"
      name="file"
      multiple
      value={files}
      onChange={(newFiles) => {
        setFiles(newFiles.slice(-1))
      }}
    />
  )
}

const DirtyForm = () => {
  const [isDirty, setIsDirty] = React.useState(false)

  return (
    <form
      onInput={() => {
        setIsDirty(true)
      }}
    >
      <MuiFileInput label="Upload" name="file" required={isDirty} />
      <output>{isDirty ? 'Unsaved' : 'Saved'}</output>
    </form>
  )
}

const ActionForm = () => {
  const [message, action] = React.useActionState(() => {
    return 'Sent'
  }, 'Draft')

  return (
    <form action={action}>
      <MuiFileInput
        label="Upload"
        inputRef={(element: HTMLElement | null) => {
          element?.setAttribute('data-message', message)
        }}
      />
      <button type="submit">Send</button>
      <output>{message}</output>
    </form>
  )
}

describe('components/MuiFileInput', () => {
  it('should give the chosen file, then display its name and its size', async () => {
    const handleChange = vi.fn(() => {})
    await render(<SingleFileInput onChange={handleChange} />)
    await userEvent.upload(getInput(), photo)

    expect(handleChange).toHaveBeenCalledTimes(1)
    expect(handleChange).toHaveBeenCalledWith(
      expect.objectContaining({ name: photo.name })
    )
    await expect.element(page.getByText('holiday.photo')).toBeVisible()
    await expect.element(page.getByText('.png')).toBeVisible()
    await expect.element(page.getByText('1.5 kB')).toBeVisible()
  })

  it('should empty the native input with the clear button', async () => {
    const handleChange = vi.fn(() => {})
    await render(<SingleFileInput onChange={handleChange} />)
    await userEvent.upload(getInput(), photo)

    expect(getNativeFilesCount()).toBe(1)

    await page.getByRole('button', { name: 'Clear' }).click()

    expect(handleChange).toHaveBeenLastCalledWith(null)
    expect(getNativeFilesCount()).toBe(0)
    await expect.element(page.getByText('Pick a file')).toBeVisible()
  })

  it('should give every chosen file when multiple', async () => {
    const handleChange = vi.fn(() => {})
    await render(
      <MuiFileInput
        label="Upload"
        multiple
        value={[photo, notes]}
        onChange={handleChange}
      />
    )

    await expect.element(page.getByText('2 files')).toBeVisible()

    await userEvent.upload(getInput(), [photo, notes])

    expect(handleChange).toHaveBeenCalledWith([
      expect.objectContaining({ name: photo.name }),
      expect.objectContaining({ name: notes.name })
    ])
  })

  it('should add no dot to the name of a file without extension', async () => {
    await render(<MuiFileInput label="Upload" value={notes} />)

    await expect
      .element(page.getByText('README', { exact: true }))
      .toBeVisible()
    expect(page.getByText('.', { exact: true }).elements()).toHaveLength(0)
  })

  it('should keep the extension of a long file name visible', async () => {
    const report = new File([''], `${LONG_NAME}.pdf`)
    await render(
      <MuiFileInput label="Upload" value={report} sx={{ width: 250 }} />
    )
    const extension = page.getByText('.pdf').element().getBoundingClientRect()
    const size = page.getByText('0 B').element().getBoundingClientRect()

    expect(extension.right).toBeLessThanOrEqual(size.left)
  })

  it('should keep its width, however long the file name is', async () => {
    const files = [
      'a.png',
      `${LONG_NAME.repeat(REPEATS_WIDER_THAN_THE_SCREEN)}.png`
    ].map((name) => {
      return new File(['x'.repeat(PHOTO_SIZE)], name)
    })
    await render(
      <>
        {files.map((file) => {
          return <MuiFileInput key={file.name} label={file.name} value={file} />
        })}
      </>
    )
    const [shortWidth, longWidth] = files.map(({ name }) => {
      const root = page
        .getByLabelText(name, { exact: true })
        .element()
        .closest(`.${fileInputClasses.root}`)

      return root?.getBoundingClientRect().width
    })

    expect(shortWidth).toBeGreaterThan(MIN_READABLE_WIDTH)
    expect(longWidth).toBe(shortWidth)
  })

  it.each(['outlined', 'filled', 'standard'] as const)(
    'should align its text with the one of a %s TextField',
    async (variant) => {
      await render(
        <div style={{ display: 'grid', justifyItems: 'start' }}>
          <TextField variant={variant} value="Reference" label="Name" />
          <MuiFileInput variant={variant} value={notes} label="Upload" />
        </div>
      )
      const text = page.getByText('README').element()
      const reference = page.getByLabelText('Name').element()
      const range = document.createRange()
      range.selectNodeContents(text)

      expect(getInsetOfText(text)).toBe(getInsetOfText(reference))
      expect(range.getBoundingClientRect().left).toBe(
        reference.getBoundingClientRect().left +
          Number.parseFloat(getComputedStyle(reference).paddingLeft)
      )
    }
  )

  it('should raise the label for a file, then lower it once cleared', async () => {
    const { rerender } = await render(
      <MuiFileInput label="Upload" value={notes} />
    )
    const label = page.getByText('Upload').first()

    await expect.element(label).toHaveAttribute('data-shrink', 'true')

    await rerender(<MuiFileInput label="Upload" value={null} />)

    await expect.element(label).toHaveAttribute('data-shrink', 'false')
  })

  it('should render an empty field for a value that is no file', async () => {
    // @ts-expect-error -- a JavaScript consumer can send a restored form state
    await render(<MuiFileInput label="Upload" placeholder="Empty" value={{}} />)

    await expect.element(page.getByText('Empty')).toBeVisible()
  })

  it('should merge the slotProps of the consumer, objects and functions', async () => {
    const inputRef = vi.fn(() => {})
    await render(
      <MuiFileInput
        label="Upload"
        inputRef={inputRef}
        slotProps={{
          htmlInput: { accept: '.xlsx' },
          input: () => {
            return { className: 'from-consumer' }
          }
        }}
      />
    )

    await expect.element(getInput()).toHaveAttribute('accept', '.xlsx')
    expect(document.querySelector('.from-consumer')).not.toBeNull()
    expect(inputRef).toHaveBeenCalledWith(getInput().element())
  })

  it('should keep its own file and send it with the form', async () => {
    await render(
      <form>
        <MuiFileInput label="Upload" name="file" />
      </form>
    )
    await userEvent.upload(getInput(), notes)

    await expect.element(page.getByText('README')).toBeVisible()

    const [form] = document.forms

    expect(new FormData(form).get('file')).toMatchObject({
      name: 'README'
    })

    form?.reset()

    await expect.element(page.getByText('README')).not.toBeInTheDocument()
  })

  it('should customize its slots', async () => {
    const handleClick = vi.fn(() => {})
    await render(
      <MuiFileInput
        label="Upload"
        value={notes}
        slots={{
          clearIcon: () => {
            return <span>x</span>
          }
        }}
        slotProps={{
          clearButton: ({ files }) => {
            return {
              'aria-label': `Remove ${files.length}`,
              onClick: handleClick
            }
          },
          sizeText: { className: 'my-size' }
        }}
      />
    )
    const button = page.getByRole('button', { name: 'Remove 1' })
    await button.click()

    await expect.element(button).toHaveTextContent('x')
    await expect.element(button).toHaveClass(fileInputClasses.clearButton)
    expect(handleClick).toHaveBeenCalledTimes(1)
    expect(document.querySelector('.my-size')).toHaveClass(
      fileInputClasses.sizeText
    )
  })

  it('should read its default props from the theme', async () => {
    const components = {
      MuiButton: {},
      MuiFileInput: {
        defaultProps: { placeholder: 'Drop' },
        styleOverrides: {
          root: {
            variants: [{ props: { multiple: true }, style: { opacity: 0.5 } }]
          }
        }
      }
    }
    const theme = createTheme({ components })
    await render(
      <ThemeProvider theme={theme}>
        <MuiFileInput
          label="Upload"
          multiple
          classes={{ root: 'from-consumer' }}
        />
      </ThemeProvider>
    )

    await expect.element(page.getByText('Drop')).toBeVisible()
    expect(document.querySelector('.from-consumer')).toHaveStyle({
      opacity: '0.5'
    })
  })

  it('should meet accessibility standard WCAG 2.2 AAA', async () => {
    const { container } = await render(
      <>
        <MuiFileInput label="Upload" placeholder="Pick a file" />
        <MuiFileInput label="Notes" value={notes} />
      </>
    )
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
      },
      rules: { 'color-contrast-enhanced': { enabled: false } }
    })

    expect(results.violations).toStrictEqual([])
  })
})

describe('components/MuiFileInput in a form', () => {
  it('should forget the file that the parent refuses', async () => {
    const handleChange = vi.fn(() => {})
    await render(
      <form>
        <MuiFileInput
          label="Upload"
          name="file"
          value={null}
          onChange={handleChange}
        />
      </form>
    )
    await userEvent.upload(getInput(), notes)

    expect(handleChange).toHaveBeenCalledTimes(1)
    await expect.poll(getNativeFilesCount).toBe(0)

    await userEvent.upload(getInput(), notes)

    expect(handleChange).toHaveBeenCalledTimes(2)
  })

  it('should send the files that the parent keeps, even after a reset', async () => {
    await render(
      <form>
        <LastFileInput />
      </form>
    )
    await userEvent.upload(getInput(), [photo, notes])

    await expect.poll(getSentNames).toStrictEqual(['README'])

    document.forms[0]?.reset()

    expect(getSentNames()).toStrictEqual([''])
    await expect.poll(getSentNames).toStrictEqual(['README'])
  })

  it('should keep the picked file when the form renders on input', async () => {
    await render(<DirtyForm />)
    const input = getInput().element()
    const transfer = new DataTransfer()
    transfer.items.add(notes)
    Reflect.set(input, 'files', transfer.files)
    input.dispatchEvent(new Event('input', { bubbles: true }))

    await expect.element(page.getByText('Unsaved')).toBeVisible()

    input.dispatchEvent(new Event('change', { bubbles: true }))

    await expect.element(page.getByText('README')).toBeVisible()
    expect(getSentNames()).toStrictEqual(['README'])
  })

  it('should reset after the action of the form', async () => {
    await render(<ActionForm />)
    await userEvent.upload(getInput(), notes)
    await page.getByRole('button', { name: 'Send' }).click()

    await expect.element(page.getByText('Sent')).toBeVisible()
    await expect.element(page.getByText('README')).not.toBeInTheDocument()
  })

  it('should keep its file when the reset of the form is prevented', async () => {
    await render(
      <>
        <form
          onReset={(event) => {
            event.preventDefault()
          }}
        >
          <MuiFileInput label="Upload" />
        </form>
        <form>
          <MuiFileInput label="Picture" />
        </form>
      </>
    )
    await userEvent.upload(getInput(), notes)
    await userEvent.upload(page.getByLabelText('Picture'), photo)

    for (const form of document.forms) {
      form.reset()
    }

    await expect
      .element(page.getByText('holiday.photo'))
      .not.toBeInTheDocument()
    await expect.element(page.getByText('README')).toBeVisible()
    expect(getNativeFilesCount()).toBe(1)
  })
})
