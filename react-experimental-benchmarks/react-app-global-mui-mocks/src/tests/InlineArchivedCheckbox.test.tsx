import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineArchivedCheckbox } from '../components/InlineArchivedCheckbox';

describe('InlineArchivedCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<InlineArchivedCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'InlineArchivedCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<InlineArchivedCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'InlineArchivedCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
