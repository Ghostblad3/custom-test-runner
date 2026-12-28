import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleShareButton } from '../components/SubtleShareButton';

describe('SubtleShareButton', () => {
  it('renders its label', () => {
    render(<SubtleShareButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<SubtleShareButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'SubtleShareButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
