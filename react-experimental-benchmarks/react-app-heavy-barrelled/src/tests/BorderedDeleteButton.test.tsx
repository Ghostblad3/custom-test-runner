import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedDeleteButton } from '../components/BorderedDeleteButton';

describe('BorderedDeleteButton', () => {
  it('renders its label', () => {
    render(<BorderedDeleteButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<BorderedDeleteButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'BorderedDeleteButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
