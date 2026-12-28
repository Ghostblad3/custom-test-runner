import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CompactPublicCheckbox } from '../components/CompactPublicCheckbox';

describe('CompactPublicCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<CompactPublicCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'CompactPublicCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<CompactPublicCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'CompactPublicCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
