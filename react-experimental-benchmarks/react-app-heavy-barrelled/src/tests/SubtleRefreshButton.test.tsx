import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleRefreshButton } from '../components/SubtleRefreshButton';

describe('SubtleRefreshButton', () => {
  it('renders its label', () => {
    render(<SubtleRefreshButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<SubtleRefreshButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'SubtleRefreshButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
