import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftRefreshButton } from '../components/SoftRefreshButton';

describe('SoftRefreshButton', () => {
  it('renders its label', () => {
    render(<SoftRefreshButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<SoftRefreshButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'SoftRefreshButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
