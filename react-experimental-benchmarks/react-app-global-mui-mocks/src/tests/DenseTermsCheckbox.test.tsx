import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseTermsCheckbox } from '../components/DenseTermsCheckbox';

describe('DenseTermsCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<DenseTermsCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'DenseTermsCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<DenseTermsCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'DenseTermsCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
