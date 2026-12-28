import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DensePinnedCheckbox } from '../components/DensePinnedCheckbox';

describe('DensePinnedCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<DensePinnedCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'DensePinnedCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<DensePinnedCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'DensePinnedCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
