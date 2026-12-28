import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftCancelButton } from '../components/SoftCancelButton';

describe('SoftCancelButton', () => {
  it('renders its label', () => {
    render(<SoftCancelButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<SoftCancelButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'SoftCancelButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
