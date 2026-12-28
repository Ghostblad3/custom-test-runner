import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostPinnedCheckbox } from '../components/GhostPinnedCheckbox';

describe('GhostPinnedCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<GhostPinnedCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'GhostPinnedCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<GhostPinnedCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'GhostPinnedCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
