import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleCopyButton } from '../components/SubtleCopyButton';

describe('SubtleCopyButton', () => {
  it('renders its label', () => {
    render(<SubtleCopyButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<SubtleCopyButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'SubtleCopyButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
