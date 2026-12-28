import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimarySelectAllCheckbox } from '../components/PrimarySelectAllCheckbox';

describe('PrimarySelectAllCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<PrimarySelectAllCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'PrimarySelectAllCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<PrimarySelectAllCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'PrimarySelectAllCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
