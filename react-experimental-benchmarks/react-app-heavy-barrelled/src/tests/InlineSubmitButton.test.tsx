import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineSubmitButton } from '../components/InlineSubmitButton';

describe('InlineSubmitButton', () => {
  it('renders its label', () => {
    render(<InlineSubmitButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<InlineSubmitButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'InlineSubmitButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
