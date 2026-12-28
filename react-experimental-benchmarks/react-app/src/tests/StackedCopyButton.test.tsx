import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedCopyButton } from '../components/StackedCopyButton';

describe('StackedCopyButton', () => {
  it('renders its label', () => {
    render(<StackedCopyButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<StackedCopyButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'StackedCopyButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
