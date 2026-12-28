import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedAgreeCheckbox } from '../components/BorderedAgreeCheckbox';

describe('BorderedAgreeCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<BorderedAgreeCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'BorderedAgreeCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<BorderedAgreeCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'BorderedAgreeCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
