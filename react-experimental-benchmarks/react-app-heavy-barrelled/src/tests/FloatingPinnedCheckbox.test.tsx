import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingPinnedCheckbox } from '../components/FloatingPinnedCheckbox';

describe('FloatingPinnedCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<FloatingPinnedCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'FloatingPinnedCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<FloatingPinnedCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'FloatingPinnedCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
