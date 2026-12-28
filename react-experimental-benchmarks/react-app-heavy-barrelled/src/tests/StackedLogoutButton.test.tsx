import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedLogoutButton } from '../components/StackedLogoutButton';

describe('StackedLogoutButton', () => {
  it('renders its label', () => {
    render(<StackedLogoutButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<StackedLogoutButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'StackedLogoutButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
