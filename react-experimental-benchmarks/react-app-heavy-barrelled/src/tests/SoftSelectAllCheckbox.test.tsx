import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftSelectAllCheckbox } from '../components/SoftSelectAllCheckbox';

describe('SoftSelectAllCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<SoftSelectAllCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'SoftSelectAllCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<SoftSelectAllCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'SoftSelectAllCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
