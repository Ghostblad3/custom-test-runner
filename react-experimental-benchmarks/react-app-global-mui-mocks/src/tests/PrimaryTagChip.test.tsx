import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryTagChip } from '../components/PrimaryTagChip';

describe('PrimaryTagChip', () => {
  it('shows its label', () => {
    render(<PrimaryTagChip label="music" />);
    expect(screen.getByText('music')).toBeTruthy();
  });

  it('calls onDelete from the remove control', () => {
    const onDelete = vi.fn();
    render(<PrimaryTagChip label="music" onDelete={onDelete} />);
    fireEvent.click(screen.getByRole('button', { name: 'remove music' }));
    expect(onDelete).toHaveBeenCalledTimes(1);
  });
});
