import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingCopyButton } from '../components/FloatingCopyButton';

describe('FloatingCopyButton', () => {
  it('renders its label', () => {
    render(<FloatingCopyButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<FloatingCopyButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'FloatingCopyButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
