import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryLogoutButton } from '../components/PrimaryLogoutButton';

describe('PrimaryLogoutButton', () => {
  it('renders its label', () => {
    render(<PrimaryLogoutButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<PrimaryLogoutButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'PrimaryLogoutButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
