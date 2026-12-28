import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryCompletedCheckbox } from '../components/PrimaryCompletedCheckbox';

describe('PrimaryCompletedCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<PrimaryCompletedCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'PrimaryCompletedCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<PrimaryCompletedCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'PrimaryCompletedCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
