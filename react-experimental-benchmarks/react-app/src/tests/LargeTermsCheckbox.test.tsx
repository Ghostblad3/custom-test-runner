import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeTermsCheckbox } from '../components/LargeTermsCheckbox';

describe('LargeTermsCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<LargeTermsCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'LargeTermsCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<LargeTermsCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'LargeTermsCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
