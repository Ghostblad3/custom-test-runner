import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineLogoutButton } from '../components/InlineLogoutButton';

describe('InlineLogoutButton', () => {
  it('renders its label', () => {
    render(<InlineLogoutButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<InlineLogoutButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'InlineLogoutButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
