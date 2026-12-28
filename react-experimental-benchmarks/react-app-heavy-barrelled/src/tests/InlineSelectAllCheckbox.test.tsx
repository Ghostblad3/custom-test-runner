import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineSelectAllCheckbox } from '../components/InlineSelectAllCheckbox';

describe('InlineSelectAllCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<InlineSelectAllCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'InlineSelectAllCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<InlineSelectAllCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'InlineSelectAllCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
