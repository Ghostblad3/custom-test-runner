import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryEnabledCheckbox } from '../components/PrimaryEnabledCheckbox';

describe('PrimaryEnabledCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<PrimaryEnabledCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'PrimaryEnabledCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<PrimaryEnabledCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'PrimaryEnabledCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
