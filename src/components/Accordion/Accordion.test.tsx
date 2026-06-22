import { render } from '@testing-library/react'
import { screen, fireEvent } from '@testing-library/dom'
import '@testing-library/jest-dom'
import { describe, test, expect, vi } from 'vitest'
import { Accordion } from './Accordion'

describe('Accordion component', () => {
  const questionText = 'What is an accordion?'
  const answerText = 'An accordion is a UI component.'

  test('renders question text', () => {
    render(<Accordion question={questionText} answer={answerText} />)

    expect(screen.getByText(questionText)).toBeInTheDocument()
  })

  test('is closed by default', () => {
    render(<Accordion question={questionText} answer={answerText} />)
    const region = screen.getByRole('region')

    expect(region).toHaveAttribute('aria-expanded', 'false')
  })

  test('is open when defaultOpen is true', () => {
    render(
      <Accordion
        question={questionText}
        answer={answerText}
        defaultOpen
      />
    )

    const region = screen.getByRole('region')

    expect(region).toHaveAttribute('aria-expanded', 'true')
  })

  test('toggles open and closed when clicked', () => {
    render(<Accordion question={questionText} answer={answerText} />)

    const region = screen.getByRole('region')

    // Open
    fireEvent.click(region)
    expect(region).toHaveAttribute('aria-expanded', 'true')

    // Close
    fireEvent.click(region)
    expect(region).toHaveAttribute('aria-expanded', 'false')
  })

  test('calls onToggle with correct value', () => {
    const onToggle = vi.fn()

    render(
      <Accordion
        question={questionText}
        answer={answerText}
        onToggle={onToggle}
      />
    )

    const region = screen.getByRole('region')

    fireEvent.click(region)
    expect(onToggle).toHaveBeenCalledWith(true)

    fireEvent.click(region)
    expect(onToggle).toHaveBeenCalledWith(false)
  })

  test('renders custom open and closed icons', () => {
    const openIcon = <span data-testid="open-icon">OPEN</span>
    const closedIcon = <span data-testid="closed-icon">CLOSED</span>

    render(
      <Accordion
        question={questionText}
        answer={answerText}
        iconOpen={openIcon}
        iconClosed={closedIcon}
      />
    )

    // Closed state
    expect(screen.getByTestId('closed-icon')).toBeInTheDocument()

    // Open state
    fireEvent.click(screen.getByRole('region'))
    expect(screen.getByTestId('open-icon')).toBeInTheDocument()
  })

  test('supports ReactNode for question and answer', () => {
    render(
      <Accordion
        question={<span>Custom Question</span>}
        answer={<span>Custom Answer</span>}
      />
    )

    expect(screen.getByText('Custom Question')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('region'))
    expect(screen.getByText('Custom Answer')).toBeInTheDocument()
  })
})
