import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseShareButton } from '../components/DenseShareButton';

describe('DenseShareButton', () => {
  it('renders its label', () => {
    render(<DenseShareButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<DenseShareButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'DenseShareButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
