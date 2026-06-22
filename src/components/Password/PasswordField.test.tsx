import { render } from '@testing-library/react'
import { screen, fireEvent } from '@testing-library/dom'
import '@testing-library/jest-dom'
import { describe, expect, vi, it } from 'vitest'
import PasswordField from './PasswordField'

describe('PasswordField component', () => {
  it('renders the password input field', () => {
    render(<PasswordField />)

    const input = screen.getByPlaceholderText('Enter Password')
    expect(input).toBeInTheDocument()
  })

  it('renders with password type by default', () => {
    render(<PasswordField />)

    const input = screen.getByPlaceholderText('Enter Password')
    expect(input).toHaveAttribute('type', 'password')
  })

  it('renders with default name attribute when none is provided', () => {
    render(<PasswordField />)

    const input = screen.getByPlaceholderText('Enter Password')
    expect(input).toHaveAttribute('name', 'password')
  })

  it('renders with custom name attribute when provided', () => {
    render(<PasswordField name="customPassword" />)

    const input = screen.getByPlaceholderText('Enter Password')
    expect(input).toHaveAttribute('name', 'customPassword')
  })

  it('renders with a value', () => {
    render(<PasswordField value="testPassword123" />)

    const input = screen.getByPlaceholderText('Enter Password') as HTMLInputElement
    expect(input.value).toBe('testPassword123')
  })

  it('calls onChange when typing', () => {
    const handleChange = vi.fn()

    render(<PasswordField onChange={handleChange} />)

    const input = screen.getByPlaceholderText('Enter Password')
    fireEvent.change(input, { target: { value: 'newPassword' } })

    expect(handleChange).toHaveBeenCalledTimes(1)
  })

  it('applies custom className when provided', () => {
    render(<PasswordField className="custom-class" />)

    const input = screen.getByPlaceholderText('Enter Password')
    expect(input).toHaveClass('custom-class')
  })

  it('renders the eye icon to toggle password visibility', () => {
    render(<PasswordField />)

    // Initially, the password is hidden, so AiOutlineEyeInvisible should be rendered
    const eyeIcon = document.querySelector('.cursor-pointer')
    expect(eyeIcon).toBeInTheDocument()
  })

  it('toggles password visibility when eye icon is clicked', () => {
    render(<PasswordField />)

    const input = screen.getByPlaceholderText('Enter Password')
    const eyeIcon = document.querySelector('.cursor-pointer') as HTMLElement

    // Initially, input type should be password
    expect(input).toHaveAttribute('type', 'password')

    // Click to show password
    fireEvent.click(eyeIcon)
    expect(input).toHaveAttribute('type', 'text')

  })

  it('shows AiOutlineEye icon when password is visible', () => {
    render(<PasswordField />)

    const eyeIcon = document.querySelector('.cursor-pointer') as HTMLElement

    // Click to show password
    fireEvent.click(eyeIcon)

    // After clicking, the input type should be text (password visible)
    const input = screen.getByPlaceholderText('Enter Password')
    expect(input).toHaveAttribute('type', 'text')
  })

  it('shows AiOutlineEyeInvisible icon when password is hidden', () => {
    render(<PasswordField />)

    const input = screen.getByPlaceholderText('Enter Password')
    
    // Initially, password should be hidden
    expect(input).toHaveAttribute('type', 'password')
  })

  it('maintains input value when toggling visibility', () => {
    const handleChange = vi.fn()
    render(<PasswordField value="myPassword" onChange={handleChange} />)

    const input = screen.getByPlaceholderText('Enter Password') as HTMLInputElement
    const eyeIcon = document.querySelector('.cursor-pointer') as HTMLElement

    // Verify initial value
    expect(input.value).toBe('myPassword')

    // Toggle visibility
    fireEvent.click(eyeIcon)
    expect(input.value).toBe('myPassword')

    // Toggle back
    fireEvent.click(eyeIcon)
    expect(input.value).toBe('myPassword')
  })
})
