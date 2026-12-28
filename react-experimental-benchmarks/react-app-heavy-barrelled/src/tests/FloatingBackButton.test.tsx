import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingBackButton } from '../components/FloatingBackButton';

describe('FloatingBackButton', () => {
  it('renders its label', () => {
    render(<FloatingBackButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<FloatingBackButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'FloatingBackButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
