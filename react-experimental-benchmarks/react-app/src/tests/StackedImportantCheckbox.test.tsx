import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedImportantCheckbox } from '../components/StackedImportantCheckbox';

describe('StackedImportantCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<StackedImportantCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'StackedImportantCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<StackedImportantCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'StackedImportantCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
