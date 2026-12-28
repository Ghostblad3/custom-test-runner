import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BorderedTermsCheckbox } from '../components/BorderedTermsCheckbox';

describe('BorderedTermsCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<BorderedTermsCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'BorderedTermsCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<BorderedTermsCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'BorderedTermsCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
