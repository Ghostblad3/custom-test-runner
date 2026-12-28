import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostRefreshButton } from '../components/GhostRefreshButton';

describe('GhostRefreshButton', () => {
  it('renders its label', () => {
    render(<GhostRefreshButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<GhostRefreshButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'GhostRefreshButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
