import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingShareButton } from '../components/FloatingShareButton';

describe('FloatingShareButton', () => {
  it('renders its label', () => {
    render(<FloatingShareButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<FloatingShareButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'FloatingShareButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
