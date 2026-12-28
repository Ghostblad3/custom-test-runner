import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingArchivedCheckbox } from '../components/FloatingArchivedCheckbox';

describe('FloatingArchivedCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<FloatingArchivedCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'FloatingArchivedCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<FloatingArchivedCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'FloatingArchivedCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
