import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineRefreshButton } from '../components/InlineRefreshButton';

describe('InlineRefreshButton', () => {
  it('renders its label', () => {
    render(<InlineRefreshButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<InlineRefreshButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'InlineRefreshButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
