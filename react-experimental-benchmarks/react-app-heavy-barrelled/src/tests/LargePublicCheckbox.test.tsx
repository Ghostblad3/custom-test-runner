import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LargePublicCheckbox } from '../components/LargePublicCheckbox';

describe('LargePublicCheckbox', () => {
  it('toggles and notifies the parent', () => {
    const onChange = vi.fn();
    render(<LargePublicCheckbox onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'LargePublicCheckbox' }) as HTMLInputElement;

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('respects defaultChecked', () => {
    render(<LargePublicCheckbox defaultChecked />);
    expect((screen.getByRole('checkbox', { name: 'LargePublicCheckbox' }) as HTMLInputElement).checked).toBe(true);
  });
});
