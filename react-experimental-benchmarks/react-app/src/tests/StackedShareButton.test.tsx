import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedShareButton } from '../components/StackedShareButton';

describe('StackedShareButton', () => {
  it('renders its label', () => {
    render(<StackedShareButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<StackedShareButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'StackedShareButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
