import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeResetButton } from '../components/LargeResetButton';

describe('LargeResetButton', () => {
  it('renders its label', () => {
    render(<LargeResetButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<LargeResetButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'LargeResetButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
