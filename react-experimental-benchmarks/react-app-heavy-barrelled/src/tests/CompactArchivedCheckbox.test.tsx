import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactArchivedCheckbox } from '../components/CompactArchivedCheckbox';

describe('CompactArchivedCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<CompactArchivedCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'CompactArchivedCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<CompactArchivedCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'CompactArchivedCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
