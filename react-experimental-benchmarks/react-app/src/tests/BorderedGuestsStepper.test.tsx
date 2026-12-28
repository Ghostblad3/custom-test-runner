import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedGuestsStepper } from '../components/BorderedGuestsStepper';

describe('BorderedGuestsStepper', () => {
  it('steps within bounds and disables at the limits', () => {
    render(<BorderedGuestsStepper initial={2} min={0} max={3} />);
    fireEvent.click(screen.getByLabelText('increase'));
    expect(screen.getByText('3')).toBeTruthy();
    expect((screen.getByLabelText('increase') as HTMLButtonElement).disabled).toBe(true);

    fireEvent.click(screen.getByLabelText('decrease'));
    expect(screen.getByText('2')).toBeTruthy();
  });

  it('clamps the initial value to max', () => {
    render(<BorderedGuestsStepper initial={50} min={0} max={3} />);
    expect(screen.getByText('3')).toBeTruthy();
  });
});
