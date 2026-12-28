import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseImportantCheckbox } from '../components/DenseImportantCheckbox';

describe('DenseImportantCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<DenseImportantCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'DenseImportantCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<DenseImportantCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'DenseImportantCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
