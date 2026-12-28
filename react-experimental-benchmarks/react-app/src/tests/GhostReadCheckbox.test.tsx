import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostReadCheckbox } from '../components/GhostReadCheckbox';

describe('GhostReadCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<GhostReadCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'GhostReadCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<GhostReadCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'GhostReadCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
