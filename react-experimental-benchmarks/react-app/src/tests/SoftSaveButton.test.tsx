import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftSaveButton } from '../components/SoftSaveButton';

describe('SoftSaveButton', () => {
  it('renders its label', () => {
    render(<SoftSaveButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<SoftSaveButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'SoftSaveButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
