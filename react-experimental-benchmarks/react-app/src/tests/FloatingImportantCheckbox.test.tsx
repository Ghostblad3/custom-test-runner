import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingImportantCheckbox } from '../components/FloatingImportantCheckbox';

describe('FloatingImportantCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<FloatingImportantCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'FloatingImportantCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<FloatingImportantCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'FloatingImportantCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
