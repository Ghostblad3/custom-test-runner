import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftEnabledCheckbox } from '../components/SoftEnabledCheckbox';

describe('SoftEnabledCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<SoftEnabledCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'SoftEnabledCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<SoftEnabledCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'SoftEnabledCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
