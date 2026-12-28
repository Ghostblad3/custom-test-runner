import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryDeleteButton } from '../components/PrimaryDeleteButton';

describe('PrimaryDeleteButton', () => {
  it('renders its label', () => {
    render(<PrimaryDeleteButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<PrimaryDeleteButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'PrimaryDeleteButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
