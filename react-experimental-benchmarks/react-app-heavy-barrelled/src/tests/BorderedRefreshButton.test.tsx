import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedRefreshButton } from '../components/BorderedRefreshButton';

describe('BorderedRefreshButton', () => {
  it('renders its label', () => {
    render(<BorderedRefreshButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<BorderedRefreshButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'BorderedRefreshButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
