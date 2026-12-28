import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftTopicChip } from '../components/SoftTopicChip';

describe('SoftTopicChip', () => {
  it('shows its label', () => {
    render(<SoftTopicChip label="music" />);
    expect(screen.getByText('music')).toBeTruthy();
  });

  it('calls onDelete from the remove control', () => {
    const onDelete = vi.fn();
    render(<SoftTopicChip label="music" onDelete={onDelete} />);
    fireEvent.click(screen.getByRole('button', { name: 'remove music' }));
    expect(onDelete).toHaveBeenCalledTimes(1);
  });
});
