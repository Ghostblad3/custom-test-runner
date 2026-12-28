import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftTermsCheckbox } from '../components/SoftTermsCheckbox';

describe('SoftTermsCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<SoftTermsCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'SoftTermsCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<SoftTermsCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'SoftTermsCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
