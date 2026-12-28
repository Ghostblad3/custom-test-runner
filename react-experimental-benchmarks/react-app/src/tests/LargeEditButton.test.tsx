import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeEditButton } from '../components/LargeEditButton';

describe('LargeEditButton', () => {
  it('renders its label', () => {
    render(<LargeEditButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<LargeEditButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'LargeEditButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
