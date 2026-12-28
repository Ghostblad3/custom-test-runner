import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactEditButton } from '../components/CompactEditButton';

describe('CompactEditButton', () => {
  it('renders its label', () => {
    render(<CompactEditButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<CompactEditButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'CompactEditButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
