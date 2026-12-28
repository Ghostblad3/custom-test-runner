import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostLogoutButton } from '../components/GhostLogoutButton';

describe('GhostLogoutButton', () => {
  it('renders its label', () => {
    render(<GhostLogoutButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<GhostLogoutButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'GhostLogoutButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
