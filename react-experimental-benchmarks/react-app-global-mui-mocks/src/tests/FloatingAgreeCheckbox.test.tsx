import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingAgreeCheckbox } from '../components/FloatingAgreeCheckbox';

describe('FloatingAgreeCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<FloatingAgreeCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'FloatingAgreeCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<FloatingAgreeCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'FloatingAgreeCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
