import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostCancelButton } from '../components/GhostCancelButton';

describe('GhostCancelButton', () => {
  it('renders its label', () => {
    render(<GhostCancelButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<GhostCancelButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'GhostCancelButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
