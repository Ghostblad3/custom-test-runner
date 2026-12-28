import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostSaveButton } from '../components/GhostSaveButton';

describe('GhostSaveButton', () => {
  it('renders its label', () => {
    render(<GhostSaveButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<GhostSaveButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'GhostSaveButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
