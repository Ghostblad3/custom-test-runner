import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedSelectAllCheckbox } from '../components/BorderedSelectAllCheckbox';

describe('BorderedSelectAllCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<BorderedSelectAllCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'BorderedSelectAllCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<BorderedSelectAllCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'BorderedSelectAllCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
