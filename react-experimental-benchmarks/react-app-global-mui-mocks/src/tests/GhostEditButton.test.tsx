import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostEditButton } from '../components/GhostEditButton';

describe('GhostEditButton', () => {
  it('renders its label', () => {
    render(<GhostEditButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<GhostEditButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'GhostEditButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
