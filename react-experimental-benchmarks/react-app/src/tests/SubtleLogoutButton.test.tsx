import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleLogoutButton } from '../components/SubtleLogoutButton';

describe('SubtleLogoutButton', () => {
  it('renders its label', () => {
    render(<SubtleLogoutButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<SubtleLogoutButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'SubtleLogoutButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
