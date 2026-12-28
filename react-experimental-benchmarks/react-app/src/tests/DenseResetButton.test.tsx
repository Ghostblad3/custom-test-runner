import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseResetButton } from '../components/DenseResetButton';

describe('DenseResetButton', () => {
  it('renders its label', () => {
    render(<DenseResetButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<DenseResetButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'DenseResetButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
