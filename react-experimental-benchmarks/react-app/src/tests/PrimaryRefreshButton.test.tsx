import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryRefreshButton } from '../components/PrimaryRefreshButton';

describe('PrimaryRefreshButton', () => {
  it('renders its label', () => {
    render(<PrimaryRefreshButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<PrimaryRefreshButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'PrimaryRefreshButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
