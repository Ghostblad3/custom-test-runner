import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedEditButton } from '../components/BorderedEditButton';

describe('BorderedEditButton', () => {
  it('renders its label', () => {
    render(<BorderedEditButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<BorderedEditButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'BorderedEditButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
