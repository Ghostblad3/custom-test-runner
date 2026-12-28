import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingCompletedCheckbox } from '../components/FloatingCompletedCheckbox';

describe('FloatingCompletedCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<FloatingCompletedCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'FloatingCompletedCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<FloatingCompletedCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'FloatingCompletedCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
