import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryArchivedCheckbox } from '../components/PrimaryArchivedCheckbox';

describe('PrimaryArchivedCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<PrimaryArchivedCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'PrimaryArchivedCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<PrimaryArchivedCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'PrimaryArchivedCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
