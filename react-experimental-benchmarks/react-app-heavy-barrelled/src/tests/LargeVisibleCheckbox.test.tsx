import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeVisibleCheckbox } from '../components/LargeVisibleCheckbox';

describe('LargeVisibleCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<LargeVisibleCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'LargeVisibleCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<LargeVisibleCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'LargeVisibleCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
