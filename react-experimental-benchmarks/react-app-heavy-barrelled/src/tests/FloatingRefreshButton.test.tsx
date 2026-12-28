import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingRefreshButton } from '../components/FloatingRefreshButton';

describe('FloatingRefreshButton', () => {
  it('renders its label', () => {
    render(<FloatingRefreshButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<FloatingRefreshButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'FloatingRefreshButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
