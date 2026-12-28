import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseCompletedCheckbox } from '../components/DenseCompletedCheckbox';

describe('DenseCompletedCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<DenseCompletedCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'DenseCompletedCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<DenseCompletedCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'DenseCompletedCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
