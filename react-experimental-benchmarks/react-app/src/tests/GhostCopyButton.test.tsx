import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostCopyButton } from '../components/GhostCopyButton';

describe('GhostCopyButton', () => {
  it('renders its label', () => {
    render(<GhostCopyButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<GhostCopyButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'GhostCopyButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
