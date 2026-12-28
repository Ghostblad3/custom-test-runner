import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactFlaggedCheckbox } from '../components/CompactFlaggedCheckbox';

describe('CompactFlaggedCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<CompactFlaggedCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'CompactFlaggedCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<CompactFlaggedCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'CompactFlaggedCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
