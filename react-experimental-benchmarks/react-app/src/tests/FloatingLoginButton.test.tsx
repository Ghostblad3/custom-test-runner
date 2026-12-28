import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingLoginButton } from '../components/FloatingLoginButton';

describe('FloatingLoginButton', () => {
  it('renders its label', () => {
    render(<FloatingLoginButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<FloatingLoginButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'FloatingLoginButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
