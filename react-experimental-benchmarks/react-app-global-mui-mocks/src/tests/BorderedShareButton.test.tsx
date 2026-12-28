import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedShareButton } from '../components/BorderedShareButton';

describe('BorderedShareButton', () => {
  it('renders its label', () => {
    render(<BorderedShareButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<BorderedShareButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'BorderedShareButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
