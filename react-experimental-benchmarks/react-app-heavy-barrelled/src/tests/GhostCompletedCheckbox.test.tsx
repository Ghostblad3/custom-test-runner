import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostCompletedCheckbox } from '../components/GhostCompletedCheckbox';

describe('GhostCompletedCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<GhostCompletedCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'GhostCompletedCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<GhostCompletedCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'GhostCompletedCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
