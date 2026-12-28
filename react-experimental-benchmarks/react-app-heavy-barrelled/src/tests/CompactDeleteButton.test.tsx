import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactDeleteButton } from '../components/CompactDeleteButton';

describe('CompactDeleteButton', () => {
  it('renders its label', () => {
    render(<CompactDeleteButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<CompactDeleteButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'CompactDeleteButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
