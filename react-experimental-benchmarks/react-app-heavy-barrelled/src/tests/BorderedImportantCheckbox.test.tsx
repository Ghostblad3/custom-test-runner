import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedImportantCheckbox } from '../components/BorderedImportantCheckbox';

describe('BorderedImportantCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<BorderedImportantCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'BorderedImportantCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<BorderedImportantCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'BorderedImportantCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
