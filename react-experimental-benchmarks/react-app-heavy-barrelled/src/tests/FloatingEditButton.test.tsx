import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingEditButton } from '../components/FloatingEditButton';

describe('FloatingEditButton', () => {
  it('renders its label', () => {
    render(<FloatingEditButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<FloatingEditButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'FloatingEditButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
