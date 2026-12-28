import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactEnabledCheckbox } from '../components/CompactEnabledCheckbox';

describe('CompactEnabledCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<CompactEnabledCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'CompactEnabledCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<CompactEnabledCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'CompactEnabledCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
