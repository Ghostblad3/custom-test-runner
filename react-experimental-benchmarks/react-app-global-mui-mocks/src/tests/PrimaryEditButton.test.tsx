import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryEditButton } from '../components/PrimaryEditButton';

describe('PrimaryEditButton', () => {
  it('renders its label', () => {
    render(<PrimaryEditButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<PrimaryEditButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'PrimaryEditButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
