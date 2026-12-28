import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedCancelButton } from '../components/BorderedCancelButton';

describe('BorderedCancelButton', () => {
  it('renders its label', () => {
    render(<BorderedCancelButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<BorderedCancelButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'BorderedCancelButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
