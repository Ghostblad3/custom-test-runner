import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftVisibleCheckbox } from '../components/SoftVisibleCheckbox';

describe('SoftVisibleCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<SoftVisibleCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'SoftVisibleCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<SoftVisibleCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'SoftVisibleCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
