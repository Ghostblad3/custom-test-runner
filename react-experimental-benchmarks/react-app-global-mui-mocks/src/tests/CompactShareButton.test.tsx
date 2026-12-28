import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactShareButton } from '../components/CompactShareButton';

describe('CompactShareButton', () => {
  it('renders its label', () => {
    render(<CompactShareButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<CompactShareButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'CompactShareButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
