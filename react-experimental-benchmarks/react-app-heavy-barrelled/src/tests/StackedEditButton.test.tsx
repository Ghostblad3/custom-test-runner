import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedEditButton } from '../components/StackedEditButton';

describe('StackedEditButton', () => {
  it('renders its label', () => {
    render(<StackedEditButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<StackedEditButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'StackedEditButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
