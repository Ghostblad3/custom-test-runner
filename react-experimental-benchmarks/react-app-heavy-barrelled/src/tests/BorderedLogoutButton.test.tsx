import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedLogoutButton } from '../components/BorderedLogoutButton';

describe('BorderedLogoutButton', () => {
  it('renders its label', () => {
    render(<BorderedLogoutButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<BorderedLogoutButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'BorderedLogoutButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
