import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleLoginButton } from '../components/SubtleLoginButton';

describe('SubtleLoginButton', () => {
  it('renders its label', () => {
    render(<SubtleLoginButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<SubtleLoginButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'SubtleLoginButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
