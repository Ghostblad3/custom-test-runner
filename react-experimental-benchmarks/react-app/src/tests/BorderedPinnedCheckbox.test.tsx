import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedPinnedCheckbox } from '../components/BorderedPinnedCheckbox';

describe('BorderedPinnedCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<BorderedPinnedCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'BorderedPinnedCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<BorderedPinnedCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'BorderedPinnedCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
