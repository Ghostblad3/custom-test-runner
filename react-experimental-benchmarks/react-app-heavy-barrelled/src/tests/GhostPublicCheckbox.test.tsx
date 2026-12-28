import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostPublicCheckbox } from '../components/GhostPublicCheckbox';

describe('GhostPublicCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<GhostPublicCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'GhostPublicCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<GhostPublicCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'GhostPublicCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
