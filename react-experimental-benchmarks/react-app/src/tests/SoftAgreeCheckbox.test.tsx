import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftAgreeCheckbox } from '../components/SoftAgreeCheckbox';

describe('SoftAgreeCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<SoftAgreeCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'SoftAgreeCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<SoftAgreeCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'SoftAgreeCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
