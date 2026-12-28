import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedCompletedCheckbox } from '../components/BorderedCompletedCheckbox';

describe('BorderedCompletedCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<BorderedCompletedCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'BorderedCompletedCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<BorderedCompletedCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'BorderedCompletedCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
