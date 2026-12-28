import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtleReadCheckbox } from '../components/SubtleReadCheckbox';

describe('SubtleReadCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<SubtleReadCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'SubtleReadCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<SubtleReadCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'SubtleReadCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
