import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingEnabledCheckbox } from '../components/FloatingEnabledCheckbox';

describe('FloatingEnabledCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<FloatingEnabledCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'FloatingEnabledCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<FloatingEnabledCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'FloatingEnabledCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
