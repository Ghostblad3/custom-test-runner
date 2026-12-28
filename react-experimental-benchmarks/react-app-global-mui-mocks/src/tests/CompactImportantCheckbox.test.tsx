import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactImportantCheckbox } from '../components/CompactImportantCheckbox';

describe('CompactImportantCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<CompactImportantCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'CompactImportantCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<CompactImportantCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'CompactImportantCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
