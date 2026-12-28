import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeArchivedCheckbox } from '../components/LargeArchivedCheckbox';

describe('LargeArchivedCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<LargeArchivedCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'LargeArchivedCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<LargeArchivedCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'LargeArchivedCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
