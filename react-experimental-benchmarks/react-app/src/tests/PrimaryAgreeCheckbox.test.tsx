import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryAgreeCheckbox } from '../components/PrimaryAgreeCheckbox';

describe('PrimaryAgreeCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<PrimaryAgreeCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'PrimaryAgreeCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<PrimaryAgreeCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'PrimaryAgreeCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
