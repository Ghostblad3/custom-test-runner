import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineAgreeCheckbox } from '../components/InlineAgreeCheckbox';

describe('InlineAgreeCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<InlineAgreeCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'InlineAgreeCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<InlineAgreeCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'InlineAgreeCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
