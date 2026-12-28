import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseCopyButton } from '../components/DenseCopyButton';

describe('DenseCopyButton', () => {
  it('renders its label', () => {
    render(<DenseCopyButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<DenseCopyButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'DenseCopyButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
