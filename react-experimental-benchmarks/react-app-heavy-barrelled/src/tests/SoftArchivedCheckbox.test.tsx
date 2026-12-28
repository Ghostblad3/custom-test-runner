import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftArchivedCheckbox } from '../components/SoftArchivedCheckbox';

describe('SoftArchivedCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<SoftArchivedCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'SoftArchivedCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<SoftArchivedCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'SoftArchivedCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
