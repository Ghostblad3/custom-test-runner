import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeNextButton } from '../components/LargeNextButton';

describe('LargeNextButton', () => {
  it('renders its label', () => {
    render(<LargeNextButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<LargeNextButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'LargeNextButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
