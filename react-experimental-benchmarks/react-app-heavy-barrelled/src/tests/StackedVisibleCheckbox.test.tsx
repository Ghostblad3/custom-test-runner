import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedVisibleCheckbox } from '../components/StackedVisibleCheckbox';

describe('StackedVisibleCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<StackedVisibleCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'StackedVisibleCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<StackedVisibleCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'StackedVisibleCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
