import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostShareButton } from '../components/GhostShareButton';

describe('GhostShareButton', () => {
  it('renders its label', () => {
    render(<GhostShareButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<GhostShareButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'GhostShareButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
