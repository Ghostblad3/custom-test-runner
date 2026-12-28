import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseSelectAllCheckbox } from '../components/DenseSelectAllCheckbox';

describe('DenseSelectAllCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<DenseSelectAllCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'DenseSelectAllCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<DenseSelectAllCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'DenseSelectAllCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
