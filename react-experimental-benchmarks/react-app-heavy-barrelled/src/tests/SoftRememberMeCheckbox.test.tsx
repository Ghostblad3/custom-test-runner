import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftRememberMeCheckbox } from '../components/SoftRememberMeCheckbox';

describe('SoftRememberMeCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<SoftRememberMeCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'SoftRememberMeCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<SoftRememberMeCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'SoftRememberMeCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
