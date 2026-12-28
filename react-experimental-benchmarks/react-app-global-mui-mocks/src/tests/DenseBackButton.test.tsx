import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseBackButton } from '../components/DenseBackButton';

describe('DenseBackButton', () => {
  it('renders its label', () => {
    render(<DenseBackButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<DenseBackButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'DenseBackButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
