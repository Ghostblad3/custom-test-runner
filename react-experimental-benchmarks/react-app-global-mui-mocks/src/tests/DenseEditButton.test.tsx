import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseEditButton } from '../components/DenseEditButton';

describe('DenseEditButton', () => {
  it('renders its label', () => {
    render(<DenseEditButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<DenseEditButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'DenseEditButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
