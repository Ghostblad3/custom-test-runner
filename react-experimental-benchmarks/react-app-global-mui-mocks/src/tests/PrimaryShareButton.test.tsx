import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryShareButton } from '../components/PrimaryShareButton';

describe('PrimaryShareButton', () => {
  it('renders its label', () => {
    render(<PrimaryShareButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<PrimaryShareButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'PrimaryShareButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
