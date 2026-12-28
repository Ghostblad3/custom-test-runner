import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostDeleteButton } from '../components/GhostDeleteButton';

describe('GhostDeleteButton', () => {
  it('renders its label', () => {
    render(<GhostDeleteButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<GhostDeleteButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'GhostDeleteButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
