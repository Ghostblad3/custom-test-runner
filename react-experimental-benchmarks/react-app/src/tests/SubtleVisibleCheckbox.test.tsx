import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleVisibleCheckbox } from '../components/SubtleVisibleCheckbox';

describe('SubtleVisibleCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<SubtleVisibleCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'SubtleVisibleCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<SubtleVisibleCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'SubtleVisibleCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
