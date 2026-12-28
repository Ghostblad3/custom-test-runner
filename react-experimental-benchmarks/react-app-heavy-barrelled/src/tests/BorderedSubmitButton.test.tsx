import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedSubmitButton } from '../components/BorderedSubmitButton';

describe('BorderedSubmitButton', () => {
  it('renders its label', () => {
    render(<BorderedSubmitButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<BorderedSubmitButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'BorderedSubmitButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
