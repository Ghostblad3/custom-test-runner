import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactResetButton } from '../components/CompactResetButton';

describe('CompactResetButton', () => {
  it('renders its label', () => {
    render(<CompactResetButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<CompactResetButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'CompactResetButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
