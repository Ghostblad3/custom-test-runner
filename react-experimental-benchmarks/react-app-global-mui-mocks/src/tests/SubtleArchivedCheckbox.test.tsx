import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleArchivedCheckbox } from '../components/SubtleArchivedCheckbox';

describe('SubtleArchivedCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<SubtleArchivedCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'SubtleArchivedCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<SubtleArchivedCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'SubtleArchivedCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
