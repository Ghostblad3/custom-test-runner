import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactSelectAllCheckbox } from '../components/CompactSelectAllCheckbox';

describe('CompactSelectAllCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<CompactSelectAllCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'CompactSelectAllCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<CompactSelectAllCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'CompactSelectAllCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
