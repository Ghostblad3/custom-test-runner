import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftImportantCheckbox } from '../components/SoftImportantCheckbox';

describe('SoftImportantCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<SoftImportantCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'SoftImportantCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<SoftImportantCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'SoftImportantCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
