import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleResetButton } from '../components/SubtleResetButton';

describe('SubtleResetButton', () => {
  it('renders its label', () => {
    render(<SubtleResetButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<SubtleResetButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'SubtleResetButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
