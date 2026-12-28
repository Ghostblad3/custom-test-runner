import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftCompletedCheckbox } from '../components/SoftCompletedCheckbox';

describe('SoftCompletedCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<SoftCompletedCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'SoftCompletedCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<SoftCompletedCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'SoftCompletedCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
