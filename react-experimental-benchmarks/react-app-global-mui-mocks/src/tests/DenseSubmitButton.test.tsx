import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseSubmitButton } from '../components/DenseSubmitButton';

describe('DenseSubmitButton', () => {
  it('renders its label', () => {
    render(<DenseSubmitButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<DenseSubmitButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'DenseSubmitButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
