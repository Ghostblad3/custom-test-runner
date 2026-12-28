import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedCompletedCheckbox } from '../components/StackedCompletedCheckbox';

describe('StackedCompletedCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<StackedCompletedCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'StackedCompletedCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<StackedCompletedCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'StackedCompletedCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
