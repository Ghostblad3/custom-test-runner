import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleEnabledCheckbox } from '../components/SubtleEnabledCheckbox';

describe('SubtleEnabledCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<SubtleEnabledCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'SubtleEnabledCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<SubtleEnabledCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'SubtleEnabledCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
