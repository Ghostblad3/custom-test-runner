import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineVisibleCheckbox } from '../components/InlineVisibleCheckbox';

describe('InlineVisibleCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<InlineVisibleCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'InlineVisibleCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<InlineVisibleCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'InlineVisibleCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
