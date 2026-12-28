import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeEnabledCheckbox } from '../components/LargeEnabledCheckbox';

describe('LargeEnabledCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<LargeEnabledCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'LargeEnabledCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<LargeEnabledCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'LargeEnabledCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
