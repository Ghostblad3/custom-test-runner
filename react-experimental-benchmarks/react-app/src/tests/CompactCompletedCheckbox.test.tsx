import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactCompletedCheckbox } from '../components/CompactCompletedCheckbox';

describe('CompactCompletedCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<CompactCompletedCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'CompactCompletedCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<CompactCompletedCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'CompactCompletedCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
