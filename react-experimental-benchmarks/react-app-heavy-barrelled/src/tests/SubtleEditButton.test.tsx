import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleEditButton } from '../components/SubtleEditButton';

describe('SubtleEditButton', () => {
  it('renders its label', () => {
    render(<SubtleEditButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<SubtleEditButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'SubtleEditButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
