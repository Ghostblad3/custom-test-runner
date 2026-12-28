import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostArchivedCheckbox } from '../components/GhostArchivedCheckbox';

describe('GhostArchivedCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<GhostArchivedCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'GhostArchivedCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<GhostArchivedCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'GhostArchivedCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
