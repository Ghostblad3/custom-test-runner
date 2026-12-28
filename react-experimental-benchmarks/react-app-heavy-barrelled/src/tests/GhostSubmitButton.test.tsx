import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostSubmitButton } from '../components/GhostSubmitButton';

describe('GhostSubmitButton', () => {
  it('renders its label', () => {
    render(<GhostSubmitButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<GhostSubmitButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'GhostSubmitButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
