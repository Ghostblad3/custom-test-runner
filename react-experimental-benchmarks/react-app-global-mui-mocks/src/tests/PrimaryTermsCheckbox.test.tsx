import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryTermsCheckbox } from '../components/PrimaryTermsCheckbox';

describe('PrimaryTermsCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<PrimaryTermsCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'PrimaryTermsCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<PrimaryTermsCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'PrimaryTermsCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
