import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedReadCheckbox } from '../components/BorderedReadCheckbox';

describe('BorderedReadCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<BorderedReadCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'BorderedReadCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<BorderedReadCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'BorderedReadCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
