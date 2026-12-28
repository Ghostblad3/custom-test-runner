import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeSubmitButton } from '../components/LargeSubmitButton';

describe('LargeSubmitButton', () => {
  it('renders its label', () => {
    render(<LargeSubmitButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<LargeSubmitButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'LargeSubmitButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
