import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedEnabledCheckbox } from '../components/BorderedEnabledCheckbox';

describe('BorderedEnabledCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<BorderedEnabledCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'BorderedEnabledCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<BorderedEnabledCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'BorderedEnabledCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
