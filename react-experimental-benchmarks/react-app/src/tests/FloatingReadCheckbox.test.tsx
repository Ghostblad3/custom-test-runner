import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingReadCheckbox } from '../components/FloatingReadCheckbox';

describe('FloatingReadCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<FloatingReadCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'FloatingReadCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<FloatingReadCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'FloatingReadCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
