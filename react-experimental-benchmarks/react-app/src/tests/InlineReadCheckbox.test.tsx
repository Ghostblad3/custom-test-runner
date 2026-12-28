import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineReadCheckbox } from '../components/InlineReadCheckbox';

describe('InlineReadCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<InlineReadCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'InlineReadCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<InlineReadCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'InlineReadCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
