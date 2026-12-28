import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeLogoutButton } from '../components/LargeLogoutButton';

describe('LargeLogoutButton', () => {
  it('renders its label', () => {
    render(<LargeLogoutButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<LargeLogoutButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'LargeLogoutButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
