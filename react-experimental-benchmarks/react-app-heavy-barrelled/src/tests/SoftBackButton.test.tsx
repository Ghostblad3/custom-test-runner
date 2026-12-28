import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftBackButton } from '../components/SoftBackButton';

describe('SoftBackButton', () => {
  it('renders its label', () => {
    render(<SoftBackButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<SoftBackButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'SoftBackButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
