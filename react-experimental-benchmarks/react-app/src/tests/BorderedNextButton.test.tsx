import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedNextButton } from '../components/BorderedNextButton';

describe('BorderedNextButton', () => {
  it('renders its label', () => {
    render(<BorderedNextButton label="Go" />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
  });

  it('calls onAction when clicked', () => {
    const onAction = vi.fn();
    render(<BorderedNextButton onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: 'BorderedNextButton' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
