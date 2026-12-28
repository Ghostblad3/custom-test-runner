import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StackedReadCheckbox } from '../components/StackedReadCheckbox';

describe('StackedReadCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<StackedReadCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'StackedReadCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<StackedReadCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'StackedReadCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
