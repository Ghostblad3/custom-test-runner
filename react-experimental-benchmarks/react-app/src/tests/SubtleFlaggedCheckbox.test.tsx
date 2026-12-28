import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleFlaggedCheckbox } from '../components/SubtleFlaggedCheckbox';

describe('SubtleFlaggedCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<SubtleFlaggedCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'SubtleFlaggedCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<SubtleFlaggedCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'SubtleFlaggedCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
