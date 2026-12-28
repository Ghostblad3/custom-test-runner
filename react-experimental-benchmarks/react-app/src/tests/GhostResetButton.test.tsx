import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostResetButton } from '../components/GhostResetButton';

describe('GhostResetButton', () => {
  it('renders its label', () => {
    render(<GhostResetButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<GhostResetButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'GhostResetButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
