import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostEnabledCheckbox } from '../components/GhostEnabledCheckbox';

describe('GhostEnabledCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<GhostEnabledCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'GhostEnabledCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<GhostEnabledCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'GhostEnabledCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
