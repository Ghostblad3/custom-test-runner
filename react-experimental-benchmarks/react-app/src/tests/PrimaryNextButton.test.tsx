import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryNextButton } from '../components/PrimaryNextButton';

describe('PrimaryNextButton', () => {
  it('renders its label', () => {
    render(<PrimaryNextButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<PrimaryNextButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'PrimaryNextButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
