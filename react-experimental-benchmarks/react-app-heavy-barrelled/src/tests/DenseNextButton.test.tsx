import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseNextButton } from '../components/DenseNextButton';

describe('DenseNextButton', () => {
  it('renders its label', () => {
    render(<DenseNextButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<DenseNextButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'DenseNextButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
