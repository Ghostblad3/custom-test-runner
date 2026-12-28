import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingSubmitButton } from '../components/FloatingSubmitButton';

describe('FloatingSubmitButton', () => {
  it('renders its label', () => {
    render(<FloatingSubmitButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<FloatingSubmitButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'FloatingSubmitButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
