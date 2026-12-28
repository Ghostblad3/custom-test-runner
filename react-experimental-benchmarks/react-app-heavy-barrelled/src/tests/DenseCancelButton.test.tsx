import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseCancelButton } from '../components/DenseCancelButton';

describe('DenseCancelButton', () => {
  it('renders its label', () => {
    render(<DenseCancelButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<DenseCancelButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'DenseCancelButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
