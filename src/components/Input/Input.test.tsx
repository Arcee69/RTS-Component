import { render } from '@testing-library/react'
import { screen, fireEvent } from '@testing-library/dom'
import '@testing-library/jest-dom'
import { describe, expect, vi } from 'vitest'
import { Input } from './input'

describe('Input component', () => {
  it('renders the input element', () => {
    render(<Input />)

    const input = screen.getByTestId('my-input')
    expect(input).toBeInTheDocument()
  })

  it('renders with placeholder text', () => {
    render(<Input placeholder="Enter your name" />)

    expect(
      screen.getByPlaceholderText('Enter your name')
    ).toBeInTheDocument()
  })

  it('renders with a value', () => {
    render(<Input value="China" />)

    const input = screen.getByTestId('my-input') as HTMLInputElement
    expect(input.value).toBe('China')
  })

  it('sets the input type correctly', () => {
    render(<Input type="email" />)

    const input = screen.getByTestId('my-input')
    expect(input).toHaveAttribute('type', 'email')
  })

  it('sets name and id attributes', () => {
    render(<Input name="username" id="username-input" />)

    const input = screen.getByTestId('my-input')
    expect(input).toHaveAttribute('name', 'username')
    expect(input).toHaveAttribute('id', 'username-input')
  })

  it('calls onChange when typing', () => {
    const handleChange = vi.fn()

    render(<Input onChange={handleChange} />)

    const input = screen.getByTestId('my-input')
    fireEvent.change(input, { target: { value: 'Hello' } })

    expect(handleChange).toHaveBeenCalledTimes(1)
  })

  it('uses default className when none is provided', () => {
    render(<Input />)

    const input = screen.getByTestId('my-input')
    expect(input.className).toContain('border-b-[0.2px]')
  })

  it('uses custom className when provided', () => {
    render(<Input className="custom-class" />)

    const input = screen.getByTestId('my-input')
    expect(input).toHaveClass('custom-class')
  })
})
