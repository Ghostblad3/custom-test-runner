import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SoftPublicCheckbox } from '../components/SoftPublicCheckbox';

describe('SoftPublicCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<SoftPublicCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'SoftPublicCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<SoftPublicCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'SoftPublicCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
