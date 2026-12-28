import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostVisibleCheckbox } from '../components/GhostVisibleCheckbox';

describe('GhostVisibleCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<GhostVisibleCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'GhostVisibleCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<GhostVisibleCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'GhostVisibleCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
