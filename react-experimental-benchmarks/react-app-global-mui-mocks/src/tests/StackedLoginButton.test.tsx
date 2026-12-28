import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedLoginButton } from '../components/StackedLoginButton';

describe('StackedLoginButton', () => {
  it('renders its label', () => {
    render(<StackedLoginButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<StackedLoginButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'StackedLoginButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
