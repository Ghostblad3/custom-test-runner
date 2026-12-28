import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedResetButton } from '../components/StackedResetButton';

describe('StackedResetButton', () => {
  it('renders its label', () => {
    render(<StackedResetButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<StackedResetButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'StackedResetButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
