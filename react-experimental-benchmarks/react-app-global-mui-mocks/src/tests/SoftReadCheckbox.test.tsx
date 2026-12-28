import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftReadCheckbox } from '../components/SoftReadCheckbox';

describe('SoftReadCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<SoftReadCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'SoftReadCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<SoftReadCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'SoftReadCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
