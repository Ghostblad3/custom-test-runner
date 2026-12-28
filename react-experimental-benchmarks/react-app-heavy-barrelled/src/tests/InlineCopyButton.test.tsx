import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineCopyButton } from '../components/InlineCopyButton';

describe('InlineCopyButton', () => {
  it('renders its label', () => {
    render(<InlineCopyButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<InlineCopyButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'InlineCopyButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
