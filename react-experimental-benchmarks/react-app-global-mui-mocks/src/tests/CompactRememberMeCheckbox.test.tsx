import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactRememberMeCheckbox } from '../components/CompactRememberMeCheckbox';

describe('CompactRememberMeCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<CompactRememberMeCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'CompactRememberMeCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<CompactRememberMeCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'CompactRememberMeCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
