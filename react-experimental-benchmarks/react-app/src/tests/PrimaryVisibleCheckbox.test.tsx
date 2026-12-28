import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryVisibleCheckbox } from '../components/PrimaryVisibleCheckbox';

describe('PrimaryVisibleCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<PrimaryVisibleCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'PrimaryVisibleCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<PrimaryVisibleCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'PrimaryVisibleCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
