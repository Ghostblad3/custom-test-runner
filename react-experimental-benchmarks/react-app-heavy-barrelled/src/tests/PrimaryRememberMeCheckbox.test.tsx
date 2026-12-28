import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryRememberMeCheckbox } from '../components/PrimaryRememberMeCheckbox';

describe('PrimaryRememberMeCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<PrimaryRememberMeCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'PrimaryRememberMeCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<PrimaryRememberMeCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'PrimaryRememberMeCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
