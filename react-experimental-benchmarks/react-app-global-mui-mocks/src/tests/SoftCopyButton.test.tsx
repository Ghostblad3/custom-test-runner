import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftCopyButton } from '../components/SoftCopyButton';

describe('SoftCopyButton', () => {
  it('renders its label', () => {
    render(<SoftCopyButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<SoftCopyButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'SoftCopyButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
