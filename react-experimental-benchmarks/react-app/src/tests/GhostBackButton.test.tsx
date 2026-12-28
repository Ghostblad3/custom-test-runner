import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostBackButton } from '../components/GhostBackButton';

describe('GhostBackButton', () => {
  it('renders its label', () => {
    render(<GhostBackButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<GhostBackButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'GhostBackButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
