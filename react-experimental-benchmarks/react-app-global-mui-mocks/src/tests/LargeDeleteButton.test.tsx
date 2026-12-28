import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeDeleteButton } from '../components/LargeDeleteButton';

describe('LargeDeleteButton', () => {
  it('renders its label', () => {
    render(<LargeDeleteButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<LargeDeleteButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'LargeDeleteButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
