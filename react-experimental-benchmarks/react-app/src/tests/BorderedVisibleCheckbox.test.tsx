import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedVisibleCheckbox } from '../components/BorderedVisibleCheckbox';

describe('BorderedVisibleCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<BorderedVisibleCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'BorderedVisibleCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<BorderedVisibleCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'BorderedVisibleCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
