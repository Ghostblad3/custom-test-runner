import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingLogoutButton } from '../components/FloatingLogoutButton';

describe('FloatingLogoutButton', () => {
  it('renders its label', () => {
    render(<FloatingLogoutButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<FloatingLogoutButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'FloatingLogoutButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
