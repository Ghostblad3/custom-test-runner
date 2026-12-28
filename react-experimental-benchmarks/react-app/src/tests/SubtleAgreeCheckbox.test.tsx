import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleAgreeCheckbox } from '../components/SubtleAgreeCheckbox';

describe('SubtleAgreeCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<SubtleAgreeCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'SubtleAgreeCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<SubtleAgreeCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'SubtleAgreeCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
