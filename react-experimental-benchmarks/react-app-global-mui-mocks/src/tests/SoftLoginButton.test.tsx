import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftLoginButton } from '../components/SoftLoginButton';

describe('SoftLoginButton', () => {
  it('renders its label', () => {
    render(<SoftLoginButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<SoftLoginButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'SoftLoginButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
