import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedCopyButton } from '../components/BorderedCopyButton';

describe('BorderedCopyButton', () => {
  it('renders its label', () => {
    render(<BorderedCopyButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<BorderedCopyButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'BorderedCopyButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
