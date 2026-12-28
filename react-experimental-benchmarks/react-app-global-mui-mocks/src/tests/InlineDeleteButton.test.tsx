import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineDeleteButton } from '../components/InlineDeleteButton';

describe('InlineDeleteButton', () => {
  it('renders its label', () => {
    render(<InlineDeleteButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<InlineDeleteButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'InlineDeleteButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
