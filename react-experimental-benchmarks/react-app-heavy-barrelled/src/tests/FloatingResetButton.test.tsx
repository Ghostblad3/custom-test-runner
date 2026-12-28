import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingResetButton } from '../components/FloatingResetButton';

describe('FloatingResetButton', () => {
  it('renders its label', () => {
    render(<FloatingResetButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<FloatingResetButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'FloatingResetButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
