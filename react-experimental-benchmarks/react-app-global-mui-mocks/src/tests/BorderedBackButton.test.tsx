import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedBackButton } from '../components/BorderedBackButton';

describe('BorderedBackButton', () => {
  it('renders its label', () => {
    render(<BorderedBackButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<BorderedBackButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'BorderedBackButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
