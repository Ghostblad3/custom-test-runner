import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedResetButton } from '../components/BorderedResetButton';

describe('BorderedResetButton', () => {
  it('renders its label', () => {
    render(<BorderedResetButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<BorderedResetButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'BorderedResetButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
