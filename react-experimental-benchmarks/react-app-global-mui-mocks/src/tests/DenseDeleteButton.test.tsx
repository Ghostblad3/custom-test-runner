import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseDeleteButton } from '../components/DenseDeleteButton';

describe('DenseDeleteButton', () => {
  it('renders its label', () => {
    render(<DenseDeleteButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<DenseDeleteButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'DenseDeleteButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
