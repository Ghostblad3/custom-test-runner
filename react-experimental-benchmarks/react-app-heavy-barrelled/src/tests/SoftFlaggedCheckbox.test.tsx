import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftFlaggedCheckbox } from '../components/SoftFlaggedCheckbox';

describe('SoftFlaggedCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<SoftFlaggedCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'SoftFlaggedCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<SoftFlaggedCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'SoftFlaggedCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
