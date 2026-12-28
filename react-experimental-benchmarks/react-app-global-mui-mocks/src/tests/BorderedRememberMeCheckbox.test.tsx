import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedRememberMeCheckbox } from '../components/BorderedRememberMeCheckbox';

describe('BorderedRememberMeCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<BorderedRememberMeCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'BorderedRememberMeCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<BorderedRememberMeCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'BorderedRememberMeCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
