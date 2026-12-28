import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeShareButton } from '../components/LargeShareButton';

describe('LargeShareButton', () => {
  it('renders its label', () => {
    render(<LargeShareButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<LargeShareButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'LargeShareButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
