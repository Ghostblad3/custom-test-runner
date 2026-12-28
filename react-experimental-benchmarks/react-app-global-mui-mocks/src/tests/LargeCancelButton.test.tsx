import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeCancelButton } from '../components/LargeCancelButton';

describe('LargeCancelButton', () => {
  it('renders its label', () => {
    render(<LargeCancelButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<LargeCancelButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'LargeCancelButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
