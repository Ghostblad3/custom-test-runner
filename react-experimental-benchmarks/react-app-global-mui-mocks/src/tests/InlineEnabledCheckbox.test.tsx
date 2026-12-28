import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineEnabledCheckbox } from '../components/InlineEnabledCheckbox';

describe('InlineEnabledCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<InlineEnabledCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'InlineEnabledCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<InlineEnabledCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'InlineEnabledCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
