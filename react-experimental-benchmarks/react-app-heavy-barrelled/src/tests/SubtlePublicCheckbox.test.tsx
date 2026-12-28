import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SubtlePublicCheckbox } from '../components/SubtlePublicCheckbox';

describe('SubtlePublicCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<SubtlePublicCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'SubtlePublicCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<SubtlePublicCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'SubtlePublicCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
