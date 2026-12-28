import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleBackButton } from '../components/SubtleBackButton';

describe('SubtleBackButton', () => {
  it('renders its label', () => {
    render(<SubtleBackButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<SubtleBackButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'SubtleBackButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
