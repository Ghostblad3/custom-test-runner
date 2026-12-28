import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedRememberMeCheckbox } from '../components/StackedRememberMeCheckbox';

describe('StackedRememberMeCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<StackedRememberMeCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'StackedRememberMeCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<StackedRememberMeCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'StackedRememberMeCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
