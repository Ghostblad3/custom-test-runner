import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargePinnedCheckbox } from '../components/LargePinnedCheckbox';

describe('LargePinnedCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<LargePinnedCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'LargePinnedCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<LargePinnedCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'LargePinnedCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
