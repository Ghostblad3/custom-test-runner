import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineResetButton } from '../components/InlineResetButton';

describe('InlineResetButton', () => {
  it('renders its label', () => {
    render(<InlineResetButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<InlineResetButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'InlineResetButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
