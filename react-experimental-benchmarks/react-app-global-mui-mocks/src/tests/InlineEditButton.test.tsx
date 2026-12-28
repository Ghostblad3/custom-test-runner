import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineEditButton } from '../components/InlineEditButton';

describe('InlineEditButton', () => {
  it('renders its label', () => {
    render(<InlineEditButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<InlineEditButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'InlineEditButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
