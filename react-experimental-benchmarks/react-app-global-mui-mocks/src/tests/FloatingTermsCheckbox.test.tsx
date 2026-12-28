import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingTermsCheckbox } from '../components/FloatingTermsCheckbox';

describe('FloatingTermsCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<FloatingTermsCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'FloatingTermsCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<FloatingTermsCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'FloatingTermsCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
