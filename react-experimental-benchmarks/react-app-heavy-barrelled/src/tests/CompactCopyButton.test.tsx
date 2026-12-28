import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactCopyButton } from '../components/CompactCopyButton';

describe('CompactCopyButton', () => {
  it('renders its label', () => {
    render(<CompactCopyButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<CompactCopyButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'CompactCopyButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
