import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseRefreshButton } from '../components/DenseRefreshButton';

describe('DenseRefreshButton', () => {
  it('renders its label', () => {
    render(<DenseRefreshButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<DenseRefreshButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'DenseRefreshButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
