import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryCancelButton } from '../components/PrimaryCancelButton';

describe('PrimaryCancelButton', () => {
  it('renders its label', () => {
    render(<PrimaryCancelButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<PrimaryCancelButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'PrimaryCancelButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
