import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeAgreeCheckbox } from '../components/LargeAgreeCheckbox';

describe('LargeAgreeCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<LargeAgreeCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'LargeAgreeCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<LargeAgreeCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'LargeAgreeCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
