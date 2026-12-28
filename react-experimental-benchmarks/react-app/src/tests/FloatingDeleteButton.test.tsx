import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingDeleteButton } from '../components/FloatingDeleteButton';

describe('FloatingDeleteButton', () => {
  it('renders its label', () => {
    render(<FloatingDeleteButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<FloatingDeleteButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'FloatingDeleteButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
