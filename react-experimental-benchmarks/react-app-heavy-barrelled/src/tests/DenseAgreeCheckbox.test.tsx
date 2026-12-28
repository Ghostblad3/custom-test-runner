import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseAgreeCheckbox } from '../components/DenseAgreeCheckbox';

describe('DenseAgreeCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<DenseAgreeCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'DenseAgreeCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<DenseAgreeCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'DenseAgreeCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
