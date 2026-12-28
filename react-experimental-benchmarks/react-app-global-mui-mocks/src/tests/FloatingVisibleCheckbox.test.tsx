import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingVisibleCheckbox } from '../components/FloatingVisibleCheckbox';

describe('FloatingVisibleCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<FloatingVisibleCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'FloatingVisibleCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<FloatingVisibleCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'FloatingVisibleCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
