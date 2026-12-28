import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimarySubmitButton } from '../components/PrimarySubmitButton';

describe('PrimarySubmitButton', () => {
  it('renders its label', () => {
    render(<PrimarySubmitButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<PrimarySubmitButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'PrimarySubmitButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
