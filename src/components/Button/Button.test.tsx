import { render } from '@testing-library/react'
import { screen, fireEvent } from '@testing-library/dom'
import '@testing-library/jest-dom'
import { describe, expect, vi } from 'vitest'
import { Button }  from './Button'

describe('Button component', () => {
    it('renders the button', () => {
        render(<Button title="Test" />)
        expect(screen.getByRole("button", { name: "Test" })).toBeInTheDocument()
    })

    it('calls onClick when clicked', () => {
        const handleClick = vi.fn()

        render(<Button title="Click me" onClick={handleClick} />)

        const button = screen.getByRole("button", { name: "Click me" })
        fireEvent.click(button)
        expect(handleClick).toHaveBeenCalledTimes(1)
    })
})

