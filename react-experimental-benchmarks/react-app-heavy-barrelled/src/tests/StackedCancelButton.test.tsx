import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedCancelButton } from '../components/StackedCancelButton';

describe('StackedCancelButton', () => {
  it('renders its label', () => {
    render(<StackedCancelButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<StackedCancelButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'StackedCancelButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
