import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeSelectAllCheckbox } from '../components/LargeSelectAllCheckbox';

describe('LargeSelectAllCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<LargeSelectAllCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'LargeSelectAllCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<LargeSelectAllCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'LargeSelectAllCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
