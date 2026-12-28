import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactRefreshButton } from '../components/CompactRefreshButton';

describe('CompactRefreshButton', () => {
  it('renders its label', () => {
    render(<CompactRefreshButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<CompactRefreshButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'CompactRefreshButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
