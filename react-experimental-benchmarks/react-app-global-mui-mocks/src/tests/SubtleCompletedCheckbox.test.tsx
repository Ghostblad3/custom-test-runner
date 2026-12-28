import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleCompletedCheckbox } from '../components/SubtleCompletedCheckbox';

describe('SubtleCompletedCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<SubtleCompletedCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'SubtleCompletedCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<SubtleCompletedCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'SubtleCompletedCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
