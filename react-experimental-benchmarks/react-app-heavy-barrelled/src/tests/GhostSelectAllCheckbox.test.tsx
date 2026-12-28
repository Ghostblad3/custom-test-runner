import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostSelectAllCheckbox } from '../components/GhostSelectAllCheckbox';

describe('GhostSelectAllCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<GhostSelectAllCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'GhostSelectAllCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<GhostSelectAllCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'GhostSelectAllCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
