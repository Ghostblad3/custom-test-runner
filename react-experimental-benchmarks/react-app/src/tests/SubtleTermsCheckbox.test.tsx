import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleTermsCheckbox } from '../components/SubtleTermsCheckbox';

describe('SubtleTermsCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<SubtleTermsCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'SubtleTermsCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<SubtleTermsCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'SubtleTermsCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
