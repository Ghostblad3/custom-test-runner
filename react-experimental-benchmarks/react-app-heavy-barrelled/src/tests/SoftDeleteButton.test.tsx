import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftDeleteButton } from '../components/SoftDeleteButton';

describe('SoftDeleteButton', () => {
  it('renders its label', () => {
    render(<SoftDeleteButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<SoftDeleteButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'SoftDeleteButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
