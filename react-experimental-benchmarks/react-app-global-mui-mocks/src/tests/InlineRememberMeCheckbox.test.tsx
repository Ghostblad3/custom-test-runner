import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineRememberMeCheckbox } from '../components/InlineRememberMeCheckbox';

describe('InlineRememberMeCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<InlineRememberMeCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'InlineRememberMeCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<InlineRememberMeCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'InlineRememberMeCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
