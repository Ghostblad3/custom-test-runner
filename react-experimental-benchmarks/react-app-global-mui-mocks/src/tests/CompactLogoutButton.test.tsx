import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactLogoutButton } from '../components/CompactLogoutButton';

describe('CompactLogoutButton', () => {
  it('renders its label', () => {
    render(<CompactLogoutButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<CompactLogoutButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'CompactLogoutButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
