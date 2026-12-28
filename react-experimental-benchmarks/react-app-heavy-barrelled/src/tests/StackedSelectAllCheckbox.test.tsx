import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedSelectAllCheckbox } from '../components/StackedSelectAllCheckbox';

describe('StackedSelectAllCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<StackedSelectAllCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'StackedSelectAllCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<StackedSelectAllCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'StackedSelectAllCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
