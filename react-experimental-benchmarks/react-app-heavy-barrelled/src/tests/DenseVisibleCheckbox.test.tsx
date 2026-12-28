import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DenseVisibleCheckbox } from '../components/DenseVisibleCheckbox';

describe('DenseVisibleCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<DenseVisibleCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'DenseVisibleCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<DenseVisibleCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'DenseVisibleCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
