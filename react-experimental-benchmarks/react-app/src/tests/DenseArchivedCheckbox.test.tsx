import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseArchivedCheckbox } from '../components/DenseArchivedCheckbox';

describe('DenseArchivedCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<DenseArchivedCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'DenseArchivedCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<DenseArchivedCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'DenseArchivedCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
