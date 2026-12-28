import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleRememberMeCheckbox } from '../components/SubtleRememberMeCheckbox';

describe('SubtleRememberMeCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<SubtleRememberMeCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'SubtleRememberMeCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<SubtleRememberMeCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'SubtleRememberMeCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
