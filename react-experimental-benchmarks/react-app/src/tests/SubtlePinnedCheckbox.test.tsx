import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtlePinnedCheckbox } from '../components/SubtlePinnedCheckbox';

describe('SubtlePinnedCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<SubtlePinnedCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'SubtlePinnedCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<SubtlePinnedCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'SubtlePinnedCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
