import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseEnabledCheckbox } from '../components/DenseEnabledCheckbox';

describe('DenseEnabledCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<DenseEnabledCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'DenseEnabledCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<DenseEnabledCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'DenseEnabledCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
