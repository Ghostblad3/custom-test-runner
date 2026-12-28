import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryResetButton } from '../components/PrimaryResetButton';

describe('PrimaryResetButton', () => {
  it('renders its label', () => {
    render(<PrimaryResetButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<PrimaryResetButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'PrimaryResetButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
