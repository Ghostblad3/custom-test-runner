import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedArchivedCheckbox } from '../components/BorderedArchivedCheckbox';

describe('BorderedArchivedCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<BorderedArchivedCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'BorderedArchivedCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<BorderedArchivedCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'BorderedArchivedCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
