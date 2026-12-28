import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactReadCheckbox } from '../components/CompactReadCheckbox';

describe('CompactReadCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<CompactReadCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'CompactReadCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<CompactReadCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'CompactReadCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
