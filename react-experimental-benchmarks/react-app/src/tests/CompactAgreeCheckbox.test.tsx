import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactAgreeCheckbox } from '../components/CompactAgreeCheckbox';

describe('CompactAgreeCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<CompactAgreeCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'CompactAgreeCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<CompactAgreeCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'CompactAgreeCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
