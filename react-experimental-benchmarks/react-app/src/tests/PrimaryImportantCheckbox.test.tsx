import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PrimaryImportantCheckbox } from '../components/PrimaryImportantCheckbox';

describe('PrimaryImportantCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<PrimaryImportantCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'PrimaryImportantCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<PrimaryImportantCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'PrimaryImportantCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
