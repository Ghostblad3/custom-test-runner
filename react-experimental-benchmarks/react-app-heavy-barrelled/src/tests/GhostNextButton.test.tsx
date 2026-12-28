import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostNextButton } from '../components/GhostNextButton';

describe('GhostNextButton', () => {
  it('renders its label', () => {
    render(<GhostNextButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<GhostNextButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'GhostNextButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
