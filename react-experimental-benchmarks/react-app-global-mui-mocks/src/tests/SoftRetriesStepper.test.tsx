import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftRetriesStepper } from '../components/SoftRetriesStepper';

describe('SoftRetriesStepper', () => {
  it('steps within bounds and disables at the limits', () => {
    render(<SoftRetriesStepper initial={2} min={0} max={3} />);
    fireEvent.click(screen.getByLabelText('increase'));
    expect(screen.getByText('3')).toBeTruthy();
    expect((screen.getByLabelText('increase') as HTMLButtonElement).disabled).toBe(true);

    fireEvent.click(screen.getByLabelText('decrease'));
    expect(screen.getByText('2')).toBeTruthy();
  });

  it('clamps the initial value to max', () => {
    render(<SoftRetriesStepper initial={50} min={0} max={3} />);
    expect(screen.getByText('3')).toBeTruthy();
  });
});
