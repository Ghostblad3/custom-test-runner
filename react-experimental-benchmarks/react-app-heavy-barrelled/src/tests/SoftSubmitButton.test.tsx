import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftSubmitButton } from '../components/SoftSubmitButton';

describe('SoftSubmitButton', () => {
  it('renders its label', () => {
    render(<SoftSubmitButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<SoftSubmitButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'SoftSubmitButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
