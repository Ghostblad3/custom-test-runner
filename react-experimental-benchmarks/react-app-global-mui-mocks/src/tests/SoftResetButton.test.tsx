import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftResetButton } from '../components/SoftResetButton';

describe('SoftResetButton', () => {
  it('renders its label', () => {
    render(<SoftResetButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<SoftResetButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'SoftResetButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
