import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedTermsCheckbox } from '../components/StackedTermsCheckbox';

describe('StackedTermsCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<StackedTermsCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'StackedTermsCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<StackedTermsCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'StackedTermsCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
