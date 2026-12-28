import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargeImportantCheckbox } from '../components/LargeImportantCheckbox';

describe('LargeImportantCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<LargeImportantCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'LargeImportantCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<LargeImportantCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'LargeImportantCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
