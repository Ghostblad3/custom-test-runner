import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseLoginButton } from '../components/DenseLoginButton';

describe('DenseLoginButton', () => {
  it('renders its label', () => {
    render(<DenseLoginButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<DenseLoginButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'DenseLoginButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
