import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingNextButton } from '../components/FloatingNextButton';

describe('FloatingNextButton', () => {
  it('renders its label', () => {
    render(<FloatingNextButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<FloatingNextButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'FloatingNextButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
