import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedPinnedCheckbox } from '../components/StackedPinnedCheckbox';

describe('StackedPinnedCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<StackedPinnedCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'StackedPinnedCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<StackedPinnedCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'StackedPinnedCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
