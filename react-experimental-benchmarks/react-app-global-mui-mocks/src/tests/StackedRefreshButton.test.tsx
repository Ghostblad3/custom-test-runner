import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedRefreshButton } from '../components/StackedRefreshButton';

describe('StackedRefreshButton', () => {
  it('renders its label', () => {
    render(<StackedRefreshButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<StackedRefreshButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'StackedRefreshButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
