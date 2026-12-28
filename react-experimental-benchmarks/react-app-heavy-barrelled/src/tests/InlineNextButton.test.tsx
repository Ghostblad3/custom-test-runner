import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineNextButton } from '../components/InlineNextButton';

describe('InlineNextButton', () => {
  it('renders its label', () => {
    render(<InlineNextButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<InlineNextButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'InlineNextButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
