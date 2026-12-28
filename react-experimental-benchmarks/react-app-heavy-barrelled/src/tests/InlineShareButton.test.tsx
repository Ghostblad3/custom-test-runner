import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineShareButton } from '../components/InlineShareButton';

describe('InlineShareButton', () => {
  it('renders its label', () => {
    render(<InlineShareButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<InlineShareButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'InlineShareButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
