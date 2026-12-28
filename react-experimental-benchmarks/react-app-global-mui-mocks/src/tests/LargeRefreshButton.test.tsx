import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeRefreshButton } from '../components/LargeRefreshButton';

describe('LargeRefreshButton', () => {
  it('renders its label', () => {
    render(<LargeRefreshButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<LargeRefreshButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'LargeRefreshButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
