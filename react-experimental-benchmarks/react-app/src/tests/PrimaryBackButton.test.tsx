import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryBackButton } from '../components/PrimaryBackButton';

describe('PrimaryBackButton', () => {
  it('renders its label', () => {
    render(<PrimaryBackButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<PrimaryBackButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'PrimaryBackButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
