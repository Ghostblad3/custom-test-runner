import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleCancelButton } from '../components/SubtleCancelButton';

describe('SubtleCancelButton', () => {
  it('renders its label', () => {
    render(<SubtleCancelButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<SubtleCancelButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'SubtleCancelButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
