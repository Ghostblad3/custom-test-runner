import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineBackButton } from '../components/InlineBackButton';

describe('InlineBackButton', () => {
  it('renders its label', () => {
    render(<InlineBackButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<InlineBackButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'InlineBackButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
