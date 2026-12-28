import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleSelectAllCheckbox } from '../components/SubtleSelectAllCheckbox';

describe('SubtleSelectAllCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<SubtleSelectAllCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'SubtleSelectAllCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<SubtleSelectAllCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'SubtleSelectAllCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
