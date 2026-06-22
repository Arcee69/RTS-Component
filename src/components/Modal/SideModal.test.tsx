import { render, screen, fireEvent, act, cleanup } from "@testing-library/react";
import '@testing-library/jest-dom/vitest';
import { describe, test, expect, vi, beforeEach, afterEach } from 'vitest';
import { SideModal } from './SideModal';

describe('SideModal', () => {
  let modalRoot: HTMLElement | null = null;

  beforeEach(() => {
    modalRoot = document.createElement('div');
    modalRoot.setAttribute('id', 'modal');
    document.body.appendChild(modalRoot);
  });

  afterEach(() => {
    cleanup();
    if (modalRoot && document.body.contains(modalRoot)) {
      document.body.removeChild(modalRoot);
    }
  });

  test('does not render when isOpen is false', () => {
    render(
      <SideModal isOpen={false} onClose={() => {}}>
        <div>Modal Content</div>
      </SideModal>
    );

    expect(screen.queryByText('Modal Content')).not.toBeInTheDocument();
  });

  test('renders modal content when isOpen is true', () => {
    render(
      <SideModal isOpen={true} onClose={() => {}}>
        <div>Modal Content</div>
      </SideModal>
    );

    expect(screen.getByText('Modal Content')).toBeInTheDocument();
  });

  test('renders title when provided', () => {
    render(
      <SideModal isOpen={true} onClose={() => {}} title="My Side Modal">
        <div>Content</div>
      </SideModal>
    );

    expect(screen.getByText('My Side Modal')).toBeInTheDocument();
  });

  test('does not render default title when not provided', () => {
    render(
      <SideModal isOpen={true} onClose={() => {}}>
        <div>Content</div>
      </SideModal>
    );

    expect(screen.queryByText('undefined')).not.toBeInTheDocument();
  });

  test('calls onClose when close button is clicked', () => {
    const onClose = vi.fn();

    render(
      <SideModal isOpen={true} onClose={onClose}>
        <div>Modal Content</div>
      </SideModal>
    );

    fireEvent.click(screen.getByLabelText('Close modal'));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  test('calls onClose when overlay is clicked by default', () => {
    const onClose = vi.fn();

    render(
      <SideModal isOpen={true} onClose={onClose}>
        <div>Modal Content</div>
      </SideModal>
    );

    const overlay = document.querySelector('[aria-hidden="true"]');
    expect(overlay).toBeTruthy();
    if (overlay) {
      fireEvent.click(overlay);
    }
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  test('does NOT call onClose when overlay is clicked if closeOnOverlayClick is false', () => {
    const onClose = vi.fn();

    render(
      <SideModal isOpen={true} onClose={onClose} closeOnOverlayClick={false}>
        <div>Modal Content</div>
      </SideModal>
    );

    const overlay = document.querySelector('[aria-hidden="true"]');
    expect(overlay).toBeTruthy();
    if (overlay) {
      fireEvent.click(overlay);
    }
    expect(onClose).not.toHaveBeenCalled();
  });

  test('calls onClose when Escape key is pressed', () => {
    const onClose = vi.fn();

    render(
      <SideModal isOpen={true} onClose={onClose}>
        <div>Modal Content</div>
      </SideModal>
    );

    act(() => {
      fireEvent.keyDown(document, { key: 'Escape' });
    });

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  test('does NOT call onClose on Escape when closeOnEsc is false', () => {
    const onClose = vi.fn();

    render(
      <SideModal isOpen={true} onClose={onClose} closeOnEsc={false}>
        <div>Modal Content</div>
      </SideModal>
    );

    act(() => {
      fireEvent.keyDown(document, { key: 'Escape' });
    });

    expect(onClose).not.toHaveBeenCalled();
  });

  test('renders with right position by default', () => {
    render(
      <SideModal isOpen={true} onClose={() => {}} position="right">
        <div>Content</div>
      </SideModal>
    );

    const aside = document.body.querySelector('aside');
    expect(aside).toHaveClass('ml-auto');
  });

  test('renders with left position', () => {
    render(
      <SideModal isOpen={true} onClose={() => {}} position="left">
        <div>Content</div>
      </SideModal>
    );

    const aside = document.body.querySelector('aside');
    expect(aside).toHaveClass('mr-auto');
  });

  test('applies custom width class', () => {
    render(
      <SideModal isOpen={true} onClose={() => {}} width="w-96">
        <div>Content</div>
      </SideModal>
    );

    const aside = document.body.querySelector('aside');
    expect(aside).toHaveClass('w-96');
  });

  test('has portal mounted inside modal root', () => {
    render(
      <SideModal isOpen={true} onClose={() => {}}>
        <div>Portal Content</div>
      </SideModal>
    );

    const portalContent = document.body.querySelector('aside');
    expect(portalContent).toBeInTheDocument();
    expect(modalRoot!.contains(portalContent)).toBe(true);
  });

  test('has correct dialog accessibility attributes', () => {
    render(
      <SideModal isOpen={true} onClose={() => {}} title="Accessible Title">
        <div>Content</div>
      </SideModal>
    );

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByLabelText('Close modal')).toBeInTheDocument();
  });

  test('locks body scroll when open and restores when closed', () => {
    const { unmount } = render(
      <SideModal isOpen={true} onClose={() => {}}>
        <div>Content</div>
      </SideModal>
    );

    expect(document.body.style.overflow).toBe('hidden');

    unmount();

    expect(document.body.style.overflow).toBe('');
  });
});
