import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GhostImportantCheckbox } from '../components/GhostImportantCheckbox';

describe('GhostImportantCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<GhostImportantCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'GhostImportantCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<GhostImportantCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'GhostImportantCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
