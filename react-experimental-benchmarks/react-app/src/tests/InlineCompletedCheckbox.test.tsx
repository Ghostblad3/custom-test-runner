import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineCompletedCheckbox } from '../components/InlineCompletedCheckbox';

describe('InlineCompletedCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<InlineCompletedCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'InlineCompletedCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<InlineCompletedCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'InlineCompletedCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
