import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseReadCheckbox } from '../components/DenseReadCheckbox';

describe('DenseReadCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<DenseReadCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'DenseReadCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<DenseReadCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'DenseReadCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
