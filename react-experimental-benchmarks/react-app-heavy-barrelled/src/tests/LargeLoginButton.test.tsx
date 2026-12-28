import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeLoginButton } from '../components/LargeLoginButton';

describe('LargeLoginButton', () => {
  it('renders its label', () => {
    render(<LargeLoginButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<LargeLoginButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'LargeLoginButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
