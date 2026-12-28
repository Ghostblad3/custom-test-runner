import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedGenreChip } from '../components/BorderedGenreChip';

describe('BorderedGenreChip', () => {
  it('shows its label', () => {
    render(<BorderedGenreChip label="music" />);
    expect(screen.getByText('music')).toBeTruthy();
  });

  it('calls onDelete from the remove control', () => {
    const onDelete = vi.fn();
    render(<BorderedGenreChip label="music" onDelete={onDelete} />);
    fireEvent.click(screen.getByRole('button', { name: 'remove music' }));
    expect(onDelete).toHaveBeenCalledTimes(1);
  });
});
