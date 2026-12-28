import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseUploadButton } from '../components/DenseUploadButton';

describe('DenseUploadButton', () => {
  it('renders its label', () => {
    render(<DenseUploadButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<DenseUploadButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'DenseUploadButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
