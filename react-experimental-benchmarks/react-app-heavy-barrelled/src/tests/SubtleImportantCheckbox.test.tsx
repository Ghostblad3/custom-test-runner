import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleImportantCheckbox } from '../components/SubtleImportantCheckbox';

describe('SubtleImportantCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<SubtleImportantCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'SubtleImportantCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<SubtleImportantCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'SubtleImportantCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
