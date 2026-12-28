import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingRememberMeCheckbox } from '../components/FloatingRememberMeCheckbox';

describe('FloatingRememberMeCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<FloatingRememberMeCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'FloatingRememberMeCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<FloatingRememberMeCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'FloatingRememberMeCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
