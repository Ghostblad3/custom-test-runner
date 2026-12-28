import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryCopyButton } from '../components/PrimaryCopyButton';

describe('PrimaryCopyButton', () => {
  it('renders its label', () => {
    render(<PrimaryCopyButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<PrimaryCopyButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'PrimaryCopyButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
