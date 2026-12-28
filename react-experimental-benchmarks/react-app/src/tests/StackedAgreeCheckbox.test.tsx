import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedAgreeCheckbox } from '../components/StackedAgreeCheckbox';

describe('StackedAgreeCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<StackedAgreeCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'StackedAgreeCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<StackedAgreeCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'StackedAgreeCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
