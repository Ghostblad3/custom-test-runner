import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftEditButton } from '../components/SoftEditButton';

describe('SoftEditButton', () => {
  it('renders its label', () => {
    render(<SoftEditButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<SoftEditButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'SoftEditButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
