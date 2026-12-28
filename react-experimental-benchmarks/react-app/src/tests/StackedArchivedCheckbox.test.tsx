import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedArchivedCheckbox } from '../components/StackedArchivedCheckbox';

describe('StackedArchivedCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<StackedArchivedCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'StackedArchivedCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<StackedArchivedCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'StackedArchivedCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
