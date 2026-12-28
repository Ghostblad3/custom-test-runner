import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeCompletedCheckbox } from '../components/LargeCompletedCheckbox';

describe('LargeCompletedCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<LargeCompletedCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'LargeCompletedCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<LargeCompletedCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'LargeCompletedCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
