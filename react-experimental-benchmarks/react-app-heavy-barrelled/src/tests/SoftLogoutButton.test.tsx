import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftLogoutButton } from '../components/SoftLogoutButton';

describe('SoftLogoutButton', () => {
  it('renders its label', () => {
    render(<SoftLogoutButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<SoftLogoutButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'SoftLogoutButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
