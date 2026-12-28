import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineCancelButton } from '../components/InlineCancelButton';

describe('InlineCancelButton', () => {
  it('renders its label', () => {
    render(<InlineCancelButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<InlineCancelButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'InlineCancelButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
