import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactLoginButton } from '../components/CompactLoginButton';

describe('CompactLoginButton', () => {
  it('renders its label', () => {
    render(<CompactLoginButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<CompactLoginButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'CompactLoginButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
