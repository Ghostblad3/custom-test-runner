import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostUserChip } from '../components/GhostUserChip';

describe('GhostUserChip', () => {
  it('shows its label', () => {
    render(<GhostUserChip label="music" />);
    expect(screen.getByText('music')).toBeTruthy();
  });

  it('calls onDelete from the remove control', () => {
    const onDelete = vi.fn();
    render(<GhostUserChip label="music" onDelete={onDelete} />);
    fireEvent.click(screen.getByRole('button', { name: 'remove music' }));
    expect(onDelete).toHaveBeenCalledTimes(1);
  });
});
