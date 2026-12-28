import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleDeleteButton } from '../components/SubtleDeleteButton';

describe('SubtleDeleteButton', () => {
  it('renders its label', () => {
    render(<SubtleDeleteButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<SubtleDeleteButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'SubtleDeleteButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
