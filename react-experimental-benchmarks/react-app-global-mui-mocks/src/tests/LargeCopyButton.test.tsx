import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeCopyButton } from '../components/LargeCopyButton';

describe('LargeCopyButton', () => {
  it('renders its label', () => {
    render(<LargeCopyButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<LargeCopyButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'LargeCopyButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
