import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedEnabledCheckbox } from '../components/StackedEnabledCheckbox';

describe('StackedEnabledCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<StackedEnabledCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'StackedEnabledCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<StackedEnabledCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'StackedEnabledCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
