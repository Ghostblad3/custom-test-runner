import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedDeleteButton } from '../components/StackedDeleteButton';

describe('StackedDeleteButton', () => {
  it('renders its label', () => {
    render(<StackedDeleteButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<StackedDeleteButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'StackedDeleteButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
