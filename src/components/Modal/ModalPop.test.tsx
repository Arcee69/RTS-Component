import { render } from '@testing-library/react';
import { screen, fireEvent } from '@testing-library/dom';
import '@testing-library/jest-dom';
import { describe, test, expect, vi } from 'vitest'
import { ModalPop } from './ModalPop';

describe('ModalPop', () => {
  let modalRoot: HTMLElement;

  beforeEach(() => {
    // Create the portal root before each test
    modalRoot = document.createElement('div');
    modalRoot.setAttribute('id', 'modal');
    document.body.appendChild(modalRoot);
  });

  afterEach(() => {
    // Cleanup after each test
    document.body.removeChild(modalRoot);
  });

  test('does not render when isOpen is false', () => {
    render(
      <ModalPop isOpen={false}>
        <div>Modal Content</div>
      </ModalPop>
    );

    expect(screen.queryByText('Modal Content')).not.toBeInTheDocument();
  });

  test('renders modal content when isOpen is true', () => {
    render(
      <ModalPop isOpen={true}>
        <div>Modal Content</div>
      </ModalPop>
    );

    expect(screen.getByText('Modal Content')).toBeInTheDocument();
  });

  test('calls closeModal when modal background is clicked', () => {
    const closeModal = vi.fn();

    render(
      <ModalPop isOpen={true} closeModal={closeModal}>
        <div>Modal Content</div>
      </ModalPop>
    );

    // Click the backdrop (parent div)
    fireEvent.click(screen.getByText('Modal Content').parentElement!);

    expect(closeModal).toHaveBeenCalledTimes(1);
  });
});
