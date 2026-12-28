import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftPinnedCheckbox } from '../components/SoftPinnedCheckbox';

describe('SoftPinnedCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<SoftPinnedCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'SoftPinnedCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<SoftPinnedCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'SoftPinnedCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
