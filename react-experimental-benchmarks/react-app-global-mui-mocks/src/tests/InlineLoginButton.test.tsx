import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineLoginButton } from '../components/InlineLoginButton';

describe('InlineLoginButton', () => {
  it('renders its label', () => {
    render(<InlineLoginButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<InlineLoginButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'InlineLoginButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
