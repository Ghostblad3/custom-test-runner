import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftShareButton } from '../components/SoftShareButton';

describe('SoftShareButton', () => {
  it('renders its label', () => {
    render(<SoftShareButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<SoftShareButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'SoftShareButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
