import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeRememberMeCheckbox } from '../components/LargeRememberMeCheckbox';

describe('LargeRememberMeCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<LargeRememberMeCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'LargeRememberMeCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<LargeRememberMeCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'LargeRememberMeCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
