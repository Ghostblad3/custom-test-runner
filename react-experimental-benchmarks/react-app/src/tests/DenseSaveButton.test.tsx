import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseSaveButton } from '../components/DenseSaveButton';

describe('DenseSaveButton', () => {
  it('renders its label', () => {
    render(<DenseSaveButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<DenseSaveButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'DenseSaveButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
