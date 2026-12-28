import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryLoginButton } from '../components/PrimaryLoginButton';

describe('PrimaryLoginButton', () => {
  it('renders its label', () => {
    render(<PrimaryLoginButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<PrimaryLoginButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'PrimaryLoginButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
