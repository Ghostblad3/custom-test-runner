import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingCancelButton } from '../components/FloatingCancelButton';

describe('FloatingCancelButton', () => {
  it('renders its label', () => {
    render(<FloatingCancelButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<FloatingCancelButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'FloatingCancelButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
