import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedSubmitButton } from '../components/StackedSubmitButton';

describe('StackedSubmitButton', () => {
  it('renders its label', () => {
    render(<StackedSubmitButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<StackedSubmitButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'StackedSubmitButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
