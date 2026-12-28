import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostFlaggedCheckbox } from '../components/GhostFlaggedCheckbox';

describe('GhostFlaggedCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<GhostFlaggedCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'GhostFlaggedCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<GhostFlaggedCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'GhostFlaggedCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
