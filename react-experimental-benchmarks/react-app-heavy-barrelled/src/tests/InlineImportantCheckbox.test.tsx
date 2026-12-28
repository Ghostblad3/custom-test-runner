import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InlineImportantCheckbox } from '../components/InlineImportantCheckbox';

describe('InlineImportantCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<InlineImportantCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'InlineImportantCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<InlineImportantCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'InlineImportantCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
