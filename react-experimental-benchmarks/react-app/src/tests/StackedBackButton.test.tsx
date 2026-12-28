import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedBackButton } from '../components/StackedBackButton';

describe('StackedBackButton', () => {
  it('renders its label', () => {
    render(<StackedBackButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<StackedBackButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'StackedBackButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
