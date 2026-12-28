import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingSelectAllCheckbox } from '../components/FloatingSelectAllCheckbox';

describe('FloatingSelectAllCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<FloatingSelectAllCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'FloatingSelectAllCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<FloatingSelectAllCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'FloatingSelectAllCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
